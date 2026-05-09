import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './input-field.component.html',
  styleUrl: './input-field.component.css',
})
export class InputFieldComponent {

  @Input() label!: string;               // label for the input
  @Input() type: string = 'text';        // input type (text, password, etc.)
  @Input() placeholder: string = '';     // placeholder text
  @Input() model!: FormControl;
   @Input() inputClass: string = 'form-control';


  @Output() valueChange = new EventEmitter<any>(); 

}
