import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-edit-airports',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent
  ],
  templateUrl: './edit-airports.component.html',
  styleUrl: './edit-airports.component.css',
})
export class EditAirportsComponent {

   @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }
}
