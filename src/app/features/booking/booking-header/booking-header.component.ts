import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking-header',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './booking-header.component.html',
  styleUrl: './booking-header.component.css',
})
export class BookingHeaderComponent {
  @Input() currentStep: number = 1;

}
