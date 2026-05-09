import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { BookingSummaryComponent } from '../booking-summary/booking-summary.component';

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
export class BookingPaymentComponent {

  @Output() stepChange = new EventEmitter<number>();
  showSummary = false;

}
