import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-gate-assignment',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent
  ],
  templateUrl: './gate-assignment.component.html',
  styleUrl: './gate-assignment.component.css',
})
export class GateAssignmentComponent {

   @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }

}
