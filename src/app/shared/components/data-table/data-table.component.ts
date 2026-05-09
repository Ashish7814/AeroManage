import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.css',
})
export class DataTableComponent {

   @Input() columns: string[] = [];
  @Input() data: any[] = [];

   @Input() showActions: boolean = false;

  @Output() statusClick = new EventEmitter<any>();
  @Output() alertClick = new EventEmitter<any>();
  
}
