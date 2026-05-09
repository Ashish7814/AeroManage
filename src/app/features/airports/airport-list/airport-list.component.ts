import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { AirportService } from '../service/airport.service';
import { Airport } from '../../../shared/models/airport.model';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { AddAirportsComponent } from '../modal/add-airports/add-airports.component';
import { EditAirportsComponent } from '../modal/edit-airports/edit-airports.component';
import { SelectFieldComponent } from '../../../shared/components/select-field/select-field.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';

@Component({
  selector: 'app-airport-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PaginationComponent,
    AddAirportsComponent,
    EditAirportsComponent,
    SelectFieldComponent,
    ButtonComponent
  ],
  templateUrl: './airport-list.component.html',
  styleUrl: './airport-list.component.css',
})
export class AirportListComponent implements OnInit {

  currentPage = 1;
  pageSize = 6;

  totalItems = 0;
  totalPages = 1;

  airports: Airport[] = [];
  allAirports: Airport[] = [];
  selectedAirport: Airport | null = null;
  filteredAirports: Airport[] = [];

  regionFilter = new FormControl('All Regions');
  statusFilter = new FormControl('All Status');

  isAddAirportOpen = false;
  isEditAirportOpen = false;

  selectedTab: 'All' | 'Active' | 'InActive' | 'Alerts' = 'All';

  constructor(private readonly airportService: AirportService, private cdr: ChangeDetectorRef) {}

  regionOptions = [
    'All Regions',
    ...this.allAirports
    .filter(a => a.regions)
    .map(a => a.regions)
  ];

  statusOptions = [
    'All Status',
    ...Array.from(new Set(
      this.allAirports
        .filter(a => a.isActive !== undefined)
        .map(a => a.isActive ? 'Active' : 'Inactive')
    ))
  ];

  ngOnInit(): void {
    this.loadAirports();

    this.regionFilter.valueChanges.subscribe(value => {
      this.applyRegionFilter(value);
    });

    this.statusFilter.valueChanges.subscribe(value => {
      this.applyStatusFilter(value);
    });
    
  }

  showModal(type: string){
    if(type === 'addAirport'){
      this.isAddAirportOpen = true;
    }
    if(type === 'editAirport'){
      this.isEditAirportOpen = true;
    }
  }

  closeAddAirportModal() {
    this.isAddAirportOpen = false; 
  }
  closeEditAirportModal() {
    this.isEditAirportOpen = false; 
  }
  
  loadAirports() {
    this.airportService.getAirports(this.currentPage, this.pageSize).subscribe({
      next: (response) => {
        console.log('Fetched airports:', response);
        this.allAirports = response.data;
        this.filteredAirports = this.allAirports;
        this.selectTab('All');
        this.setPageData();

        this.regionOptions = [
          'All Regions',
          ...this.allAirports
          .filter(a => a.regions)
          .map(a => a.regions)
        ];
        this.statusOptions = [
          'All Status',
          ...Array.from(new Set(
            this.allAirports
              .filter(a => a.isActive !== undefined)
              .map(a => a.isActive ? 'Active' : 'Inactive')
          ))
        ];

        this.cdr.detectChanges(); // Manually trigger change detection if needed
        // Handle the response data as needed
      },
      error: (error) => {
        console.error('Error fetching airports:', error);
        // Handle the error as needed
      }
    });
  }

  selectTab(tab: 'All' | 'Active' | 'InActive' | 'Alerts') {
    this.selectedTab = tab;
    this.currentPage = 1; // Reset to first page when tab changes

    if(tab === 'All') {
      this.filteredAirports = [...this.allAirports];
    }
    else if(tab === 'Active') {
      this.filteredAirports = this.allAirports.filter(a => a.isActive);
    }
    else if(tab === 'InActive') {
      this.filteredAirports = this.allAirports.filter(a => !a.isActive);
    }
    else if(tab === 'Alerts') {
      this.filteredAirports = this.allAirports.filter(a => a.airportCode === 'CDG');
      // this.filteredAirports = this.allAirports.filter(a => a.departingFlights?.some(f => f.hasWeatherAlert) || a.arrivingFlights?.some(f => f.hasWeatherAlert));
    }
      this.totalItems = this.filteredAirports.length;
    this.totalPages = Math.ceil(this.totalItems / this.pageSize);
    this.setPageData();
  }

  applyRegionFilter(status: string | null){
    if(!status|| status === 'All Regions'){
      this.filteredAirports = [...this.allAirports];
    }
    else{
      this.filteredAirports = this.allAirports.filter(f => f.regions === status);
    }
    this.currentPage = 1;
    this.totalItems = this.filteredAirports.length;
    this.totalPages = Math.ceil(this.totalItems / this.pageSize);

    this.setPageData();
  }

  applyStatusFilter(status: string | null){
    if(!status|| status === 'All Status'){
      this.filteredAirports = [...this.allAirports];
    }
    else if(status === 'Active'){
      this.filteredAirports = this.allAirports.filter(f => f.isActive === true);
    }
    else if(status === 'Inactive'){
      this.filteredAirports = this.allAirports.filter(f => f.isActive === false);
    }
    this.currentPage = 1;
    this.totalItems = this.filteredAirports.length;
    this.totalPages = Math.ceil(this.totalItems / this.pageSize);

    this.setPageData();
  }

  setPageData() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.airports = this.filteredAirports.slice(start, end);
  }

  selectAirport(airport: Airport) {
    console.log('Selected airport:', airport);
    this.selectedAirport = airport;
    // Implement logic to handle the selected airport, e.g., navigate to details page or open a modal
  }
  onPageChange(page: number){
    this.currentPage = page;
    this.setPageData();
  }
}
