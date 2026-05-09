import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { AddScheduleTemplateComponent } from '../modal/add-schedule-template/add-schedule-template.component';
import { GenerateFlightsComponent } from '../modal/generate-flights/generate-flights.component';
import { FlightScheduleTemplate } from '../../../shared/models/flight.model';
import { ScheduleTemplateService } from '../service/schedule-template.service';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { FormControl } from '@angular/forms';
import { SelectFieldComponent } from '../../../shared/components/select-field/select-field.component';
import { EditScheduleTemplateComponent } from '../modal/edit-schedule-template/edit-schedule-template.component';

@Component({
  selector: 'app-template-list',
  standalone: true,
  imports: [
    CommonModule,
    ButtonComponent,
    AddScheduleTemplateComponent,
    GenerateFlightsComponent,
    EditScheduleTemplateComponent,
    PaginationComponent,
    SelectFieldComponent
  ],
  templateUrl: './template-list.component.html',
  styleUrls: ['./template-list.component.css'],
})
export class TemplateListComponent implements OnInit{

  templates: FlightScheduleTemplate[] = [];
  days: string[] = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
  ];

  isScheduleTemplate = false;
  isGenerateFlightTemplate = false;
  isEditScheduleTemplate = false;
  isGenertateFlightFromTemplate = false;
  filteredTemplates: FlightScheduleTemplate[] = [];
  allTemplates: FlightScheduleTemplate[] = [];

  currentPage = 1;
  pageSize = 6;

  totalItems = 0;
  totalPages = 1;

  selectedTab: 'All' | 'Active' | 'Inactive' | 'Log' = 'All';
  routeFilter = new FormControl('All Routes');
  recurrenceFilter = new FormControl('All Reccurence');

  constructor(private scheduleTemplate: ScheduleTemplateService, private cdr: ChangeDetectorRef) {}


  showModal(type: string) {
    if (type === 'generateFlights') {
      this.isGenerateFlightTemplate = true;
    }

    if (type === 'addTemplate') {
      this.isScheduleTemplate = true;
    }
    if(type === 'editTemplate'){
      this.isEditScheduleTemplate = true;
    }
    if(type === 'genertateFlightFromTemplate'){
      this.isGenertateFlightFromTemplate = true;
    }
  }

  routeOptions = [
    'All Routes',
    ...this.allTemplates
      .filter(t => t.route && t.route.routeCode)  // keep only flights with routeCode
      .map(t => t.route.routeCode)               // extract routeCode
  ];

  recurrenceOptions = [
    'All Reccurence',
    ...this.allTemplates
      .filter(t => t.recurrence && t.recurrence)  // keep only flights with routeCode
      .map(t => t.recurrence)               // extract routeCode
  ];

ngOnInit(): void {
  this.loadScheduleTemplate();

  this.routeFilter.valueChanges.subscribe(route => {
    this.onRouteChange(route);
  });

  this.recurrenceFilter.valueChanges.subscribe(recurrence => {
    this.onRecurrenceChange(recurrence);
  });

}

  closeScheduleTemplate(){
    this.isScheduleTemplate = false;
  }

  closeFlightTemplate(){
    this.isGenerateFlightTemplate = false;
  }
  closeEditScheduleTemplate(){
    this.isEditScheduleTemplate = false;
  }
  closeGenertateFlightFromTemplate(){
    this.isGenertateFlightFromTemplate = false;
  }

  isDayActive(tmpl: FlightScheduleTemplate, day: string): boolean {
    return tmpl?.recurrence?.daysOfWeek?.includes(day) ?? false;
  }

  formatTime(time: string): string {
    if (!time) return '';
    return time.substring(0, 5); // "09:45:00" → "09:45"
  }

  formatDate(date: string): string {
    if (!date) return '';

    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }

  // loadScheduleTemplate(){
  //   this.scheduleTemplate.getScheduleTempate().subscribe({
  //     next:(schedule: FlightScheduleTemplate[]) => {
  //       console.log("Schedule Template: ", schedule);
  //       this.templates = schedule;

  //       this.cdr.detectChanges();
  //     },
  //     error: err => console.error(err)
  //   });

  // }

  loadScheduleTemplate() {
    this.scheduleTemplate.getScheduleTemplates().subscribe({
      next: (res) => {
        console.log("Schedule Template Response: ", res);

        // res.items contains the actual data
        // this.templates = res.items;
        this.allTemplates = res.items;
        this.activeTab('All');

        this.routeOptions = [
          'All Routes',
          ...this.allTemplates
            .filter(t => t.route && t.route.routeCode)  // keep only flights with routeCode
            .map(t => t.route.routeCode)               // extract routeCode
        ];
        this.recurrenceOptions = [
          'All Recurrence',
          ...Array.from(
            new Set(
              this.allTemplates
                .filter(t => t.recurrence)   // only items with recurrence
                .map(t => t.recurrence)
            )
          )
        ];

        // optional pagination values
        // this.totalCount = res.totalCount;
        // this.pageNumber = res.pageNumber;
        // this.pageSize = res.pageSize;

        this.cdr.detectChanges();
      },
      error: err => console.error(err)
    });
  }
  activeTab(tab: 'All' | 'Active' | 'Inactive' | 'Log') {
    this.selectedTab = tab;
    this.currentPage = 1; // reset page

    if(tab === 'All') {
      this.filteredTemplates = [...this.allTemplates];
    }
    else if(tab === 'Active') {
      this.filteredTemplates = this.allTemplates.filter(t => t.isActive);
    }
    else if(tab === 'Inactive') {
      this.filteredTemplates = this.allTemplates.filter(t => !t.isActive);
    }
    else if(tab === 'Log') {
      this.filteredTemplates = this.allTemplates.filter(t => t.isActive);
    } 

    this.totalItems = this.filteredTemplates.length;
    this.totalPages = Math.ceil(this.totalItems / this.pageSize);

    this.setPageData();
  }

  onRouteChange(value: any) {
    if (!value || value === 'All Routes') {
      this.filteredTemplates = [...this.allTemplates];
    } else {
      this.filteredTemplates = this.allTemplates.filter(f =>
        f.route?.routeCode === value
      );
    }

    this.currentPage = 1;
    this.totalItems = this.filteredTemplates.length;
    this.totalPages = Math.ceil(this.totalItems / this.pageSize);
    this.setPageData();
  }
  onRecurrenceChange(value: any) {
    if (!value || value === 'All Recurrence') {
      this.filteredTemplates = [...this.allTemplates];
    } else {
      this.filteredTemplates = this.allTemplates.filter(f =>
        f.recurrence?.recurrenceType === value
      );
    }

    this.currentPage = 1;
    this.totalItems = this.filteredTemplates.length;
    this.totalPages = Math.ceil(this.totalItems / this.pageSize);
    this.setPageData();
  }

  onPageChange(page: number) {

    this.currentPage = page;

    this.setPageData();

  }

  setPageData() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.templates = this.filteredTemplates.slice(start, end);
  }
  

}
