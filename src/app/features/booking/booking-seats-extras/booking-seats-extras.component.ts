import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { BookingSummaryComponent } from '../booking-summary/booking-summary.component';
import { BookingService } from '../service/booking.service';

@Component({
  selector: 'app-booking-seats-extras',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    BookingSummaryComponent
  ],
  templateUrl: './booking-seats-extras.component.html',
  styleUrl: './booking-seats-extras.component.css',
})
export class BookingSeatsExtrasComponent implements OnInit{

  // @Output() stepChange = new EventEmitter<number>();

  // SEAT_ROWS = Array.from({ length: 12 }, (_, i) => i + 1);
  // LEFT_COLS = ['A', 'B', 'C'];
  // RIGHT_COLS = ['D', 'E', 'F'];

  // OCCUPIED = [
  //   '1A','1C','2B','3A','3C','4B','5A','6C',
  //   '7B','8A','9C','10B','2C','4A'
  // ];

  // FIRST_ROWS = [1, 2];
  // BUSINESS_ROWS = [3, 4, 5];

  // seats: Record<number, string> = {};
  
  // selectedSeats: string[] = [];
  // currentPaxSeat = 0;
  // passengers = ['Passenger 1', 'Passenger 2'];

 
  // isOccupied(seat: string): boolean {
  //   return this.OCCUPIED.includes(seat);
  // }

  // getSeatClass(seat: string, row: number): string {
  //   if (this.isOccupied(seat)) return 'occupied';
  //   if (this.selectedSeats.includes(seat)) return 'selected';
  //   if (this.FIRST_ROWS.includes(row)) return 'first';
  //   if (this.BUSINESS_ROWS.includes(row)) return 'business';
  //   return 'available';
  // }

  // selectSeat(seat: string): void {
  //   if (this.isOccupied(seat)) return;

  //   const pax = this.currentPaxSeat;
  //   const prev = this.seats[pax];

  //   // remove previous selection
  //   if (prev) {
  //     this.selectedSeats = this.selectedSeats.filter(s => s !== prev);
  //   }

  //   this.seats[pax] = seat;
  //   this.selectedSeats.push(seat);
  // }




  // ==============================
  // OUTPUT (STEP NAVIGATION)
  // ==============================
  @Output() stepChange = new EventEmitter<number>();

  // ==============================
  // PASSENGERS
  // ==============================
  passengers: string[] = [];
  currentPaxSeat = 0;
  showSummary = false;
  currentStep = 3;
  

  // ==============================
  // SEAT CONFIG
  // ==============================
  SEAT_ROWS = Array.from({ length: 12 }, (_, i) => i + 1);
  LEFT_COLS = ['A', 'B', 'C'];
  RIGHT_COLS = ['D', 'E', 'F'];

  FIRST_ROWS = [1, 2];
  BUSINESS_ROWS = [3, 4, 5];

  OCCUPIED = [
    '1A','1C','2B','3A','3C','4B','5A','6C',
    '7B','8A','9C','10B','2C','4A'
  ];

  // ==============================
  // STATE
  // ==============================
  seats: Record<number, string> = {};
  selectedSeats: string[] = [];

  baggageQty = 0;

  addons: Record<string, number> = {};

  pricing = {
    base: 120,
    tax: 15,
    fee: 10,
    baggage: 0,
    extras: 0,
    promo: 0
  };

  selectedFlight = {
    origin: 'NYC',
    dest: 'LON',
    flightNum: 'AI-202',
    class: 'Economy',
    dep: '10:00',
    arr: '22:00'
  };

  constructor(private bookingService: BookingService) {}
  
  ngOnInit(){
    // console.log('Passenger List:', this.bookingService.passengerList);
    // const list = this.bookingService.passengerList;
    // this.passengers = list.map((_, i) => `Passenger ${i + 1}`);
    const data = this.bookingService.passengerDetails;

    if (data?.passengers) {
      this.passengers = data.passengers.map(
        (p: any, i: number) => `${p.firstname} (${p.passengerType})`
      );
    }
     // Restore saved Seat & Extras data
  this.seats = this.bookingService.seatExtrasData.seats || {};
  this.baggageQty = this.bookingService.seatExtrasData.baggageQty || 0;
  this.addons = this.bookingService.seatExtrasData.addons || {};

  this.selectedSeats = Object.values(this.seats);
  
    this.showSummary = true;
  }
  // ==============================
  // SEAT HELPERS
  // ==============================
  isOccupied(seat: string): boolean {
    return this.OCCUPIED.includes(seat);
  }

  getSeatClass(seat: string, row: number): string {
    if (this.isOccupied(seat)) return 'occupied';
    const currentSeat = this.seats[this.currentPaxSeat];
    
  if (seat === currentSeat) return 'selected'; // active pax
  if (Object.values(this.seats).includes(seat)) return 'selected-other';
    // if (this.selectedSeats.includes(seat)) return 'selected';
    if (this.FIRST_ROWS.includes(row)) return 'first';
    if (this.BUSINESS_ROWS.includes(row)) return 'business';
    return 'available';
  }

  // ==============================
  // SEAT SELECTION
  // ==============================
  selectSeat(seatId: string): void {
    if (this.isOccupied(seatId)) return;

    const pax = this.currentPaxSeat;
    // this.seats[pax] = seatId;
    const prev = this.seats[pax];
      // ✅ Get passengers
    const data = this.bookingService.bookingData;
    if (data?.passengers  && data.passengers[pax]) {
      data.passengers[pax].seat = seatId;
    }

    this.bookingService.bookingData = data;

    console.log('Updated Booking Data:', this.bookingService.bookingData);

    // // ✅ SAVE TO SERVICE
    // const bookingData = this.bookingService.bookingData || {};
    //  bookingData.seatSelections = this.seats;
    //  this.bookingService.bookingData = bookingData;

    // remove previous seat
    if (prev) {
      this.selectedSeats = this.selectedSeats.filter(s => s !== prev);
    }

    // assign new seat
    this.seats[pax] = seatId;
    this.selectedSeats.push(seatId);
  }

  switchPaxSeat(idx: number): void {
    this.currentPaxSeat = idx;
  }

  // ==============================
  // BAGGAGE
  // ==============================
  changeBaggage(delta: number): void {
   this.baggageQty = Math.max(0, Math.min(5, this.baggageQty + delta));
    this.pricing.baggage = this.baggageQty * 35;
  }

  // ==============================
  // ADDONS
  // ==============================
  toggleAddon(key: string, price: number, checked: boolean): void {
    if (checked) {
      this.addons[key] = price;
    } else {
      delete this.addons[key];
    }

    this.pricing.extras = Object.values(this.addons)
      .reduce((sum, val) => sum + val, 0);
  }

  // ==============================
  // NAVIGATION
  // ==============================
  // goToStep(step: number): void {
  //   this.stepChange.emit(step);
  // }

  validateSeats(): boolean {
    const totalPassengers = this.passengers.length;
    const selectedCount = Object.keys(this.seats).length;

    return selectedCount === totalPassengers;
  }

    goToStep(step: number) {
      if (step > this.currentStep) {
        if (!this.validateSeats()) {
          alert('Please select seat for all passengers');
          return;
        }
        this.saveData();
      }
      this.stepChange.emit(step); 
    }

  // ==============================
  // COMPUTED VALUES (STEP 3 + 4)
  // ==============================
  get total(): number {
    return (
      this.pricing.base +
      this.pricing.tax +
      this.pricing.fee +
      this.pricing.baggage +
      this.pricing.extras -
      this.pricing.promo
    );
  }

  get seatsText(): string {
    return Object.entries(this.seats)
      .map(([i, s]) => `Pax ${+i + 1}: ${s}`)
      .join(', ') || 'None selected';
  }

  get addonsText(): string {
    return Object.keys(this.addons).join(', ') || 'None';
  }

  // ==============================
  // OPTIONAL: PAYMENT HANDLER
  // ==============================
  processPayment(): void {
    console.log('Processing payment...', {
      seats: this.seats,
      addons: this.addons,
      total: this.total
    });
  }

  saveData() {

  this.bookingService.seatExtrasData = {
    seats: this.seats,
    baggageQty: this.baggageQty,
    addons: this.addons
  };

  console.log(
    'Seat Extras Data:',
    this.bookingService.seatExtrasData
  );
}


}
