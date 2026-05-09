import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-select-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './select-field.component.html',
  styleUrl: './select-field.component.css',
})
export class SelectFieldComponent {

  @Input() options: string[] = [];
  @Input() label!: string;               // label for the input
  @Input() type: string = 'text';        // input type (text, password, etc.)
  @Input() placeholder: string = 'Select...';     // placeholder text
  @Input() model!: FormControl; 

  @Output() valueChange = new EventEmitter<any>(); 

  // get isInvalid(): boolean {
  //   return !!(this.model && this.model.invalid && this.model.touched);
  // }

}
