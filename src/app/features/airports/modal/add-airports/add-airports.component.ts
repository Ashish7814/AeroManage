import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-add-airports',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent
  ],
  templateUrl: './add-airports.component.html',
  styleUrl: './add-airports.component.css',
})
export class AddAirportsComponent {

  @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }
}
