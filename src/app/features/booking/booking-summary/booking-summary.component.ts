import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { BookingService } from '../service/booking.service';
import { DurationPipe } from '../../../shared/pipes/duration-pipe';

@Component({
  selector: 'app-booking-summary',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DurationPipe
  ],
  templateUrl: './booking-summary.component.html',
  styleUrl: './booking-summary.component.css',
})
export class BookingSummaryComponent implements OnInit{
  
  flight: any;
  passengers: any;

  constructor(private bookingService: BookingService) {}

  ngOnInit() {
    
    this.flight = this.bookingService.selectedFlight;
    this.passengers = this.bookingService.passengers;
  }

  get totalPassengers(): number {
    return (this.passengers?.adult || 0) +
          (this.passengers?.children || 0);
  }

  get baseFare(): number {
    return (this.flight?.economyPrice || 0) * this.totalPassengers;
  }

  get taxes(): number {
    return this.baseFare * 0.1; // example 10%
  }
  get serviceFee(): number {
    const base = this.baseFare;

    // ✅ 6% of base fare
    let fee = base * 0.06;

    // ✅ small passenger addition
    fee += this.totalPassengers * 20;

    // ✅ minimum & maximum cap (important)
    fee = Math.max(150, fee);   // minimum ₹150
    fee = Math.min(500, fee);   // max ₹500

    return Math.round(fee);
  }

  get total(): number {
    return this.baseFare + this.taxes + this.serviceFee; // service fee
  }

}
