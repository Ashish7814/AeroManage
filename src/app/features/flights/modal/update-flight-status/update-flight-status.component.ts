import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Flight } from '../../../../shared/models/flight.model';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-update-flight-status',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, ButtonComponent
  ],
  templateUrl: './update-flight-status.component.html',
  styleUrl: './update-flight-status.component.css',
})
export class UpdateFlightStatusComponent {

  @Input() flight!: Flight;
  @Output() close = new EventEmitter<void>();

   closeModal() {
    this.close.emit();
  }

}
