import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { Aircraft } from '../../../shared/models/aircraft.model';
import { AircraftService } from '../service/aircraft.service';
import { SelectFieldComponent } from '../../../shared/components/select-field/select-field.component';
import { InputFieldComponent } from '../../../shared/components/input-field/input-field.component';
import { AddAircraftComponent } from '../modal/add-aircraft/add-aircraft.component';
import { UpdateAircraftStatusComponent } from '../modal/update-aircraft-status/update-aircraft-status.component';
import { EditAircraftComponent } from '../modal/edit-aircraft/edit-aircraft.component';
import { CardComponent } from '../../../shared/components/card/card.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';

@Component({
  selector: 'app-aircraft-detail.component',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PaginationComponent,
    SelectFieldComponent,
    AddAircraftComponent,
    UpdateAircraftStatusComponent,
    EditAircraftComponent,
    ButtonComponent
    // CardComponent
  ],
  templateUrl: './aircraft-detail.component.html',
  styleUrl: './aircraft-detail.component.css',
})
export class AircraftDetailComponent implements OnInit {

  currentPage = 1;
  pageSize = 6;

  totalItems = 0;
  totalPages = 1;

  aircrafts: Aircraft[] = [];
  allAircrafts: Aircraft[] = [];
  filteredAircrafts: Aircraft[] = [];
  selectedAircraft: Aircraft | null = null;

  isAddAircraftModalOpen = false;
  isUpdateAircraftStatusOpen = false;
  isEditAircraftOpen = false;

  selectedTab: 'All' | 'Available' | 'Maintenance' | 'Out-Of-Service' = 'All';

  statusFilter = new FormControl('All Statuses');
  statusOptions: string[] = ['All Statuses'];

  typeFilter = new FormControl('All Types');
  typeOptions: string[] = ['All Types'];

  availableCount = 0;
  maintenanceCount = 0;
  outofservice = 0;

  constructor(private readonly aircraftService: AircraftService, private cdr: ChangeDetectorRef) {}

  // statusOptions = [
  //   'All Routes',
  //   ...this.allAircrafts
  //     .filter(f => f.currentStatus && f.currentStatus)  // keep only flights with routeCode
  //     .map(f => f.currentStatus)               // extract routeCode
  // ];

  showModal(type: string) {
    if (type === 'addAircraft') {
      this.isAddAircraftModalOpen = true;
    }
    else if(type === 'updateAircraftStatus') {
      this.isUpdateAircraftStatusOpen = true;
    }

    else if(type === 'editAircraft') {
      this.isEditAircraftOpen = true;
    }
  }

  closeAddAircraftModal() {
    this.isAddAircraftModalOpen = false;
  }
  closeUpdateAircraftStatusModel(){
    this.isUpdateAircraftStatusOpen = false;
  }

  closeEditAircraftModal() {
    this.isEditAircraftOpen = false;
  }

  ngOnInit(){
    this.loadAircrafts();
    this.statusFilter.valueChanges.subscribe(value => {
      this.applyStatusFilter(value);
    });

    this.typeFilter.valueChanges.subscribe(value => {
      this.applyTypeFilter(value);
    });
  }

  loadAircrafts() {
    this.aircraftService.getAircrafts(this.currentPage, this.pageSize).subscribe({
      next: (response) => {
        this.allAircrafts = response.data;
        console.log('Fetched aircrafts:', response);
        this.filteredAircrafts = this.allAircrafts; // for pagination
        this.availableCount = this.filteredAircrafts.filter(a => a.currentStatus === 'Available').length;
        this.maintenanceCount = this.filteredAircrafts.filter(a => a.currentStatus === 'Maintenance').length;
        this.outofservice = this.filteredAircrafts.filter(a => a.currentStatus === 'Out Of Service').length;
        this.selectTab('All');
        this.setPageData();
        const statuses = this.allAircrafts
          .map(a => a.currentStatus)
          .filter((s): s is string => !!s);
        this.statusOptions = ['All Statuses', ...Array.from(new Set(statuses))];

        const types = this.allAircrafts
          .map(a => a.model)
          .filter((t): t is string => !!t);
        this.typeOptions = ['All Types', ...Array.from(new Set(types))];
        
        this.cdr.detectChanges(); 
      },
      error: err => console.error('Error fetching aircrafts:', err)
    });
  }

//   applyStatusFilter(status: string | null){
//   if(!status|| status === 'All Statuses'){
//     this.filteredAircrafts = [...this.allAircrafts];
//   }
//   else{
//     this.filteredAircrafts = this.allAircrafts.filter(f => f.currentStatus === status);
//   }
//   this.currentPage = 1;
//   this.totalItems = this.filteredAircrafts.length;
//   this.totalPages = Math.ceil(this.totalItems / this.pageSize);

//   this.setPageData();
// }

 applyStatusFilter(status: string | null) {
    if (!status || status === 'All Statuses') {
      this.filteredAircrafts = [...this.allAircrafts];
    } else {
      this.filteredAircrafts = this.allAircrafts.filter(a => a.currentStatus === status);
    }

    // Reset pagination
    this.currentPage = 1;
    this.totalItems = this.filteredAircrafts.length;
    this.totalPages = Math.ceil(this.totalItems / this.pageSize);

    this.setPageData();
  }

  applyTypeFilter(type: string | null) {
    if (!type || type === 'All Types') {
      this.filteredAircrafts = [...this.allAircrafts];
    } else {
      this.filteredAircrafts = this.allAircrafts.filter(a => a.model === type);
    }

    // Reset pagination
    this.currentPage = 1;
    this.totalItems = this.filteredAircrafts.length;
    this.totalPages = Math.ceil(this.totalItems / this.pageSize);

    this.setPageData();
  }

  selectTab(tab: 'All' | 'Available' | 'Maintenance' | 'Out-Of-Service') {
    this.selectedTab = tab;
    this.currentPage = 1; // reset page

    if(tab === 'All') {
      this.filteredAircrafts = [...this.allAircrafts];
    }
    else if(tab === 'Available') {
      this.filteredAircrafts = this.allAircrafts.filter(a => a.currentStatus === 'Available');
    }

    else if(tab === 'Maintenance') {
      this.filteredAircrafts = this.allAircrafts.filter(a => a.currentStatus === 'Maintenance');
    }
    else if(tab === 'Out-Of-Service') {
      this.filteredAircrafts = this.allAircrafts.filter(a => a.currentStatus === 'Out Of Service');
    }

    this.totalItems = this.filteredAircrafts.length;
    this.totalPages = Math.ceil(this.totalItems / this.pageSize);
    this.setPageData();

  }


  setPageData() {

    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;

    this.aircrafts = this.filteredAircrafts.slice(start, end);

  }

  selectAircraft(aircraft: Aircraft) {
    this.selectedAircraft = aircraft;
    console.log('Selected aircraft:', aircraft);
  }
  onPageChange(page: number) {

    this.currentPage = page;

    this.setPageData();

  }

}
