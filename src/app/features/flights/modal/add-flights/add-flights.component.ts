import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-add-flights',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent
  ],
  templateUrl: './add-flights.component.html',
  styleUrl: './add-flights.component.css',
})
export class AddFlightsComponent {

   @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }
  
}
