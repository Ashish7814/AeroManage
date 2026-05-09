import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-edit-aircraft',
  standalone: true,
  imports: [
     CommonModule,
    ReactiveFormsModule,
    ButtonComponent
  ],
  templateUrl: './edit-aircraft.component.html',
  styleUrl: './edit-aircraft.component.css',
})
export class EditAircraftComponent {

   @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }

}
