import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-assign-crew',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent
  ],
  templateUrl: './assign-crew.component.html',
  styleUrl: './assign-crew.component.css',
})
export class AssignCrewComponent {

   @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }

}
