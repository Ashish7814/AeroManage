import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { BookingService } from '../service/booking.service';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookingSummaryComponent } from '../booking-summary/booking-summary.component';

@Component({
  selector: 'app-booking-passenger',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    BookingSummaryComponent
  ],
  templateUrl: './booking-passenger.component.html',
  styleUrl: './booking-passenger.component.css',
})
export class BookingPassengerComponent implements OnInit{

  passengerForm!: FormGroup;
  passengerList: any[] = [];
  showSummary = false;
  currentStep = 2;

  @Output() stepChange = new EventEmitter<number>();

  constructor( private fb: FormBuilder, private bookingService: BookingService) {}

  // ngOnInit(): void {
  //   this.passengerForm = this.fb.group({
  //     passengers: this.fb.array([]),
  //     firstname: ['', Validators.required],
  //     lastname: ['', Validators.required],
  //     dateofbirth: ['', Validators.required],
  //     gender: ['', Validators.required],
  //     nationality: ['', Validators.required],
  //     passengerType: ['', Validators.required],
  //     passportNumber: ['', Validators.required],
  //     passportExpiry: ['', Validators.required],
  //     contactEmail: ['', Validators.required],
  //     phoneNumber: ['', Validators.required],

  //   });
  //   const p = this.bookingService.passengers;

  //   // fallback if no data
  //   if (!p) {
  //     this.passengerList = [{ type: 'Adult' }];
  //     return;
  //   }

  //   // create dynamic passenger list
  //   this.passengerList = [
  //     ...Array(p.adult || 0).fill({ type: 'Adult' }),
  //     ...Array(p.children || 0).fill({ type: 'Child' }),
  //     ...Array(p.infant || 0).fill({ type: 'Infant' })
  //   ];
  //   this.showSummary = true;
  // }

  ngOnInit(): void {
  this.passengerForm = this.fb.group({
    passengers: this.fb.array([]),
    contactEmail: ['', Validators.required],
    phoneNumber: ['', Validators.required],
  });

  const p = this.bookingService.passengers;

  if (!p) {
    this.passengerList = [{ type: 'Adult' }];
  } else {
    this.passengerList = [
      ...Array(p.adult || 0).fill({ type: 'Adult' }),
      ...Array(p.children || 0).fill({ type: 'Child' }),
      ...Array(p.infant || 0).fill({ type: 'Infant' })
    ];
  }

  this.createPassengerForms();

 const savedData = this.bookingService.passengerDetails;

  console.log('Saved Passenger Data:', savedData);

  if (savedData) {

    this.passengerForm.patchValue({
      contactEmail: savedData.contactEmail,
      phoneNumber: savedData.phoneNumber
    });

    const passengersArray = this.passengers; // FormArray getter

    if (
      savedData.passengers &&
      passengersArray.length === savedData.passengers.length
    ) {
      passengersArray.patchValue(savedData.passengers);
    }
  }


  this.showSummary = true;
}
  

get passengers(): FormArray {
  return this.passengerForm.get('passengers') as FormArray;
}

createPassengerForms() {
  this.passengerList.forEach((p) => {
    this.passengers.push(
      this.fb.group({
        firstname: ['', Validators.required],
        lastname: ['', Validators.required],
        dateofbirth: ['', Validators.required],
        gender: ['', Validators.required],
        nationality: ['', Validators.required],
        passengerType: [p.type, Validators.required],
        passportNumber: ['', Validators.required],
        passportExpiry: ['', Validators.required],
      })
    );
  });
}

  goToStep(step: number) {
     console.log('Form Valid:', this.passengerForm.valid);
  console.log(this.passengerForm.value);
    if (step > this.currentStep) {
      if (this.passengerForm.invalid) {
        this.passengerForm.markAllAsTouched();
        return;
      }
      this.saveData();
    }
    this.stepChange.emit(step); 
  }

  // goToNextStep(step: number){

  //    if (this.passengerForm.invalid) {
  //     this.passengerForm.markAllAsTouched();
  //     return;
  //   }
  //   this.stepChange.emit(3);
  // }
  saveData() {
     const formValue = this.passengerForm.value;

    this.bookingService.passengerDetails = {
      passengers: formValue.passengers,
      contactEmail: formValue.contactEmail,
      phoneNumber: formValue.phoneNumber
    };

    console.log('Passenger delta', this.bookingService.passengerDetails);
      // this.bookingService.passengerDetails = this.passengerList;
  }

}
