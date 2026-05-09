import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-update-aircraft-status',
  standalone: true,
  imports: [
     CommonModule,
    ReactiveFormsModule,
    ButtonComponent
  ],
  templateUrl: './update-aircraft-status.component.html',
  styleUrl: './update-aircraft-status.component.css',
})
export class UpdateAircraftStatusComponent {

  @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }

}
