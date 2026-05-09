import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {

  @Input() title!: string;
@Input() value!: string | number | null;
 @Input() icon?: string;
  @Input() trend?: string;

  // Add this
  @Input() currency: boolean = false;

}
