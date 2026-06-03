import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { BookingSummaryComponent } from '../booking-summary/booking-summary.component';
import { BookingService } from '../service/booking.service';

@Component({
  selector: 'app-booking-payment',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    BookingSummaryComponent
  ],
  templateUrl: './booking-payment.component.html',
  styleUrl: './booking-payment.component.css',
})
export class BookingPaymentComponent implements OnInit {

  @Output() stepChange = new EventEmitter<number>();
  showSummary = false;

  paymentMethod: string = 'card';

   constructor(
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {

  }

  selectPayment(method: string): void {
    this.paymentMethod = method;
  }

   goToStep(step: number): void {
    this.stepChange.emit(step);
  }

   processPayment(): void {
    console.log('Payment Method:', this.paymentMethod);

    switch (this.paymentMethod) {
      case 'card':
        console.log('Processing Card Payment');
        break;

      case 'upi':
        console.log('Processing UPI Payment');
        break;

      case 'netbanking':
        console.log('Processing Net Banking Payment');
        break;

      case 'wallet':
        console.log('Processing Wallet Payment');
        break;
    }
  }
}
