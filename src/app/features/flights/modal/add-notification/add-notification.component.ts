import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-add-notification',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent
  ],
  templateUrl: './add-notification.component.html',
  styleUrl: './add-notification.component.css',
})
export class AddNotificationComponent {

   @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }

}
