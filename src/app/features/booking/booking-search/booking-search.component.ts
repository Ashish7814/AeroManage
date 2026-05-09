import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, ElementRef, EventEmitter, HostListener, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookingSummaryComponent } from '../booking-summary/booking-summary.component';
import { BookingService } from '../service/booking.service';
import { Flight } from '../../../shared/models/flight.model';
import { DurationPipe } from '../../../shared/pipes/duration-pipe';
import { AirportService } from '../../airports/service/airport.service';
import { Airport } from '../../../shared/models/airport.model';

@Component({
  selector: 'app-booking-search',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    BookingSummaryComponent,
    DurationPipe
  ],
  templateUrl: './booking-search.component.html',
  styleUrl: './booking-search.component.css',
})
export class BookingSearchComponent implements OnInit {

  tripForm!: FormGroup;
  showTraveller = false;
  showSummary = false;
  flights: Flight[] = [];
  allflights: Flight[] = [];
  loading = false;
  showResults = false;
  selectedFlightId: number | null = null;
  currentStep = 1;
  searchFormData: any = null;

  fromSuggestions: Airport[] = [];
  toSuggestions: Airport[] = [];
  private searchTimeout: any;

  
  @Output() stepChange = new EventEmitter<number>();
  @ViewChild('travellerBox') travellerBox!: ElementRef;

  constructor(private fb: FormBuilder, private bookingService: BookingService, private airportService: AirportService, private cdr: ChangeDetectorRef, private eRef: ElementRef) {}
  
  ngOnInit(): void {
    this.tripForm = this.fb.group({
      tripType: ['OneWay'],
      from: ['', Validators.required],
      to: ['', Validators.required],
      departureDate: ['', Validators.required],
      returnDate: [''],
      seatClass: ['Economy'],
      passengers: this.fb.group({
        adult: [1],
        children: [0],
        infant: [0],
        senior: [0]
      })
    });
    if (this.bookingService.searchFormData) {
      this.tripForm.patchValue(this.bookingService.searchFormData);
    }
    if (this.bookingService.passengers) {
      this.passengers.patchValue(this.bookingService.passengers);
    }

    if (this.bookingService.selectedFlight) {
      this.selectedFlightId = this.bookingService.selectedFlight.flightId;
      this.flights = this.bookingService.allFlights || [];
      this.showResults = true;
      
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (
      this.showTraveller &&
      this.travellerBox &&
      !this.travellerBox.nativeElement.contains(event.target)
    ) {
      this.showTraveller = false;
    }
  }

  toggleTraveller() {
    this.showTraveller = !this.showTraveller;
  }
  

  setTripType(type: string) {
    // this.tripForm.patchValue({ tripType: type });

    // if (type !== 'RoundTrip') {
    //   this.tripForm.patchValue({ returnDate: null });
    // }
    this.tripForm.patchValue({ tripType: type });

    const returnCtrl = this.tripForm.get('returnDate');
    if (type === 'RoundTrip') {
      returnCtrl?.setValidators(Validators.required);
    } else {
      returnCtrl?.clearValidators();
      returnCtrl?.setValue('');
    }
    returnCtrl?.updateValueAndValidity();
  }

  

  swapRoutes() {
    const fromValue = this.tripForm.get('from')?.value;
    const toValue = this.tripForm.get('to')?.value;

    this.tripForm.patchValue({
      from: toValue,
      to: fromValue
    });
  }

  get tripType() {
    return this.tripForm.get('tripType')?.value;
  }

  get passengers(): FormGroup {
    return this.tripForm.get('passengers') as FormGroup;
  }

  get totalPassengers(): number {
    const p = this.passengers.value;
    return p.adult + p.children + p.infant;
  }

  updateCount(type: string, action: 'inc' | 'dec') {
    const control = this.passengers.get(type);
    let value = control?.value || 0;

    if (action === 'inc') value++;
    if (action === 'dec' && value > 0) value--;

    if (type === 'adult' && value < 1) return;

    control?.setValue(value);
  }

  searchFlights() {
    if (this.tripForm.invalid) {
      this.tripForm.markAllAsTouched();
      return;
    }
    const form = this.tripForm.value;

    const payload = {
      from: form.from,
      to: form.to,
      departureDate: form.departureDate,
      returnDate: form.tripType === 'RoundTrip' ? form.returnDate : null,
      tripType: form.tripType,
      seatClass: form.seatClass,
      passengers: form.passengers
    };
    
    console.log('Request Payload:', payload);
    this.bookingService.searchFormData = this.tripForm.value;
    this.bookingService.passengers = this.passengers.value;
    this.loading = true;
    
    this.bookingService.searchflights(payload).subscribe({
      next: (res) => {
        this.flights = res.data;
        this.allflights = this.flights;
        this.loading = false;
        this.showResults = true; 

         this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('API Error:', err);
        this.loading = false;
      }
    });
  }
 

  getControl(name: string): FormControl {
    return this.tripForm.get(name) as FormControl;
  }


  

  selectFlight(f: any) {
    this.selectedFlightId = f.flightId;
    // ✅ STORE DATA IN SERVICE
    this.bookingService.selectedFlight = f;
    this.bookingService.searchFormData = this.tripForm.value;
    this.bookingService.passengers = this.passengers.value;
  
  }

  goToStep(step: number) {
    if (step > 1 && !this.selectedFlightId) {
      alert('Select flight first');
      return;
    }
 
    this.bookingService.searchFormData = this.tripForm.value;
    this.bookingService.passengers = this.passengers.value;
    this.bookingService.allFlights = this.flights;
    this.showSummary = true;
    this.stepChange.emit(step);
    // this.currentStep = step;
  }

  onFromSearch(event: any) {
    const value = event.target.value?.trim();

    if (!value || value.length < 2) {
      this.fromSuggestions = [];
      return;
    }

    clearTimeout(this.searchTimeout);

    this.searchTimeout = setTimeout(() => {
      this.fetchFromAirports(value);
       this.cdr.detectChanges();
    }, 300);
    
  }

  onToSearch(event: any) {
    const value = event.target.value?.trim();

    if (!value || value.length < 2) {
      this.toSuggestions = [];
      return;
    }

    clearTimeout(this.searchTimeout);

    this.searchTimeout = setTimeout(() => {
      this.fetchToAirports(value);
    }, 300);
  }
  
  fetchFromAirports(query: string) {
    this.bookingService.getAirports(query).subscribe({
      next: (res: any) => {

        // 🔥 IMPORTANT: correct mapping from your response
        this.fromSuggestions = res?.data || [];
        this.cdr.detectChanges();

        console.log("Suggestions:", this.fromSuggestions);
      },
      error: (err) => {
        console.error(err);
        this.fromSuggestions = [];
      }
    });
  }

  fetchToAirports(query: string) {
    this.bookingService.getAirports(query).subscribe({
      next: (res: any) => {
        this.toSuggestions = res?.data || [];
        this.cdr.detectChanges(); // important
      },
      error: () => {
        this.toSuggestions = [];
      }
    });
  }
  
  selectFrom(item: any) {
    this.tripForm.patchValue({
       from: `${item.airportCode} — ${item.city}`
    });

    this.fromSuggestions = [];
  }

  selectTo(item: any) {
    this.tripForm.patchValue({
      to: `${item.airportCode} — ${item.city}`
    });

    this.toSuggestions = [];
  }

}
