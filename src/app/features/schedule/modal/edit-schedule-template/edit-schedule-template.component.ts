import { CommonModule } from '@angular/common';
import { emitDistinctChangesOnlyDefaultValue } from '@angular/compiler';
import { Component, EventEmitter, Output, output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-edit-schedule-template',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent
  ],
  templateUrl: './edit-schedule-template.component.html',
  styleUrl: './edit-schedule-template.component.css',
})
export class EditScheduleTemplateComponent {
  
  @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }

}
