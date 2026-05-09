import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css',
})
export class ButtonComponent {

  @Input() label: string = 'Button';
  // @Input() variant: 'primary' | 'secondary' | 'danger' | 'success' | 'modal-close' | 'warning' = 'primary';
  @Input() variant: 'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'modal-close' = 'primary';
  // @Input() size: 'sm' | 'md'| 'lg' = 'md';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() disabled = false;
  @Input() type: 'button' | 'submit' = 'button';
  @Output() click = new EventEmitter<void>();
  @Input() stopPropagation: boolean = false;


   handleClick(event: Event) {
    if (this.stopPropagation) {
      event.stopPropagation(); // prevents parent row click
    }
    if (!this.disabled) {
      this.click.emit();
    }
  }
}
