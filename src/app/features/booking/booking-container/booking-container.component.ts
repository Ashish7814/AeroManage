import { Component } from '@angular/core';
import { BookingHeaderComponent } from '../booking-header/booking-header.component';
import { BookingSearchComponent } from '../booking-search/booking-search.component';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { BookingPassengerComponent } from '../booking-passenger/booking-passenger.component';
import { BookingSeatsExtrasComponent } from '../booking-seats-extras/booking-seats-extras.component';
import { BookingPaymentComponent } from '../booking-payment/booking-payment.component';

@Component({
  selector: 'app-booking-container',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    BookingHeaderComponent,
    BookingSearchComponent,
    BookingPassengerComponent,
    BookingSeatsExtrasComponent,
    BookingPaymentComponent
  ],
  templateUrl: './booking-container.component.html',
  styleUrl: './booking-container.component.css',
})
export class BookingContainerComponent {

    currentStep = 1;

  goToStep(step: number) {
    this.currentStep = step;
     window.scrollTo({ top: 0, behavior: 'smooth' });
  }

}
