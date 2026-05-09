import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-add-delay-reason',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent
  ],
  templateUrl: './add-delay-reason.component.html',
  styleUrl: './add-delay-reason.component.css',
})
export class AddDelayReasonComponent {

   @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }

}
