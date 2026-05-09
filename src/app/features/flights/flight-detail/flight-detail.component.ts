import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CrewMember, Flight, FlightStatus, SeatBreakdown } from '../../../shared/models/flight.model';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FlightDetailDrawerComponent } from '../modal/flight-detail-drawer/flight-detail-drawer.component';
import { AssignCrewComponent } from '../modal/assign-crew/assign-crew.component';
import { GateAssignmentComponent } from '../modal/gate-assignment/gate-assignment.component';
import { AddFlightsComponent } from '../modal/add-flights/add-flights.component';
import { UpdateFlightStatusComponent } from '../modal/update-flight-status/update-flight-status.component';
import { FlightService } from '../service/flight.service';
import { DataTableComponent } from '../../../shared/components/data-table/data-table.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { SelectFieldComponent } from '../../../shared/components/select-field/select-field.component';
import { InputFieldComponent } from '../../../shared/components/input-field/input-field.component';
import { AddNotificationComponent } from '../modal/add-notification/add-notification.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';



@Component({
  selector: 'app-flight-detail.component',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FlightDetailDrawerComponent,
    AssignCrewComponent,
    GateAssignmentComponent,
    AddFlightsComponent,
    PaginationComponent,
    SelectFieldComponent,
    InputFieldComponent,
    UpdateFlightStatusComponent,
    AddNotificationComponent,
    ButtonComponent
  ],
  templateUrl: './flight-detail.component.html',
  styleUrl: './flight-detail.component.css',
})
export class FlightDetailComponent implements OnInit {

flights: Flight[] = [];
 crew: CrewMember[] = [];

selectedFlight: Flight | null = null;

isAssignCrewOpen = false;
isGateAssignmentOpen = false;
isAddFlightOpen = false;
isUpdateStatusModalOpen = false;
isDrawerOpen = false;
isassignCrew = false;
isUpdateStatusOpen = false;
isAddAlertOpen = false;

currentPage = 1;
pageSize = 6;

totalItems = 0;
totalPages = 1;

allFlights: Flight[] = [];
filteredFlights: Flight[] = [];
dateFilter = new FormControl('');
statusFilter = new FormControl('All Statuses');

routeFilter = new FormControl('All Routes');

searchFilter = new FormControl('');


// tableData: any[] = [];

selectedTab: 'All' | 'Today' | 'Delayed / Alerts' | 'Completed' = 'All';

constructor(private flightService: FlightService, private cdr: ChangeDetectorRef) {}

showModal(type: string) {

  if (type === 'assignCrew') {
    this.isAssignCrewOpen = true;
  }
  

  if (type === 'gateAssignment') {
    this.isGateAssignmentOpen = true;
  }

  if (type === 'addFlight') {
    this.isAddFlightOpen = true;
  }

  if (type === 'updateStatus') {
    this.isUpdateStatusModalOpen = true;
  }

  if(type === 'assignCrew'){
    this.isAssignCrewOpen = true;
  }
  if(type === 'updateStatus'){
    this.isUpdateStatusOpen = true;
  }
  if(type === 'addAlert'){
    this.isAddAlertOpen = true;
  }

}
routeOptions = [
  'All Routes',
  ...this.allFlights
    .filter(f => f.route && f.route.routeCode)  // keep only flights with routeCode
    .map(f => f.route.routeCode)               // extract routeCode
];

statusOptions = [
  'All Statuses',
  ...this.allFlights
     .filter(s => s.flightStatus)
     .map(s => s.flightStatus)
];
closeAssignCrew() {
  this.isAssignCrewOpen = false;
}

closeGateAssignment() {
  this.isGateAssignmentOpen = false;
}

closeAddFlight() {
  this.isAddFlightOpen = false;
}

closeDrawer() {
  this.selectedFlight = null;
}


handleDrawerModal(event: { modal: string; flightId?: number }) {
  console.log('Drawer event:', event);

  this.selectedFlight = this.selectedFlight; // keep context if needed

  this.showModal(event.modal); // reuse your existing function
}

ngOnInit() {
  this.loadFlights();

  this.statusFilter.valueChanges.subscribe(status => {
    this.applyStatusFilter(status);
  });
  this.routeFilter.valueChanges.subscribe(route => {
    this.onRouteChange(route);
  });
}

loadFlights() {
  this.flightService.getFlights().subscribe({
    next: (flights: Flight[]) => {
      console.log('Flights:', flights);   // should log the array
      this.allFlights = flights; 
      this.selectTab('All');

      this.statusOptions = [
        'All Statuses',
        ...[...new Set(
          this.allFlights
            .filter(f => f.flightStatus)
            .map(f => f.flightStatus)
        )]
      ];

        this.routeOptions = [
          'All Routes',
          ...[...new Set(
            this.allFlights
              .filter(f => f.route && f.route.routeCode)
              .map(f => f.route.routeCode)
          )]
        ];
      // this.totalItems = flights.length;
      //     this.currentPage = 1; // reset page

      // // calculate pages
      // // this.totalPages = Math.ceil(this.totalItems / this.pageSize);
      // this.totalPages = Math.ceil(this.totalItems / this.pageSize);

      // // load first page
      // this.setPageData(); 
      this.cdr.detectChanges();     
    },
    error: err => console.error(err)
  });
}

selectTab(tab: 'All' | 'Today' | 'Delayed / Alerts' | 'Completed') {
  this.selectedTab = tab;
  this.currentPage = 1; // reset page

  if (tab === 'All') {
    this.filteredFlights = [...this.allFlights];
  } else if (tab === 'Today') {
    const today = new Date();
    this.filteredFlights = this.allFlights.filter(f => {
      const dep = new Date(f.departureDateTime);
      return dep.getFullYear() === today.getFullYear() &&
             dep.getMonth() === today.getMonth() &&
             dep.getDate() === today.getDate();
    });
  } else if (tab === 'Delayed / Alerts') {
    this.filteredFlights = this.allFlights.filter(f =>
      ['delayed', 'cancelled'].includes(f.flightStatus.toLowerCase())
    );
  } else if (tab === 'Completed') {
    this.filteredFlights = this.allFlights.filter(f =>
      ['departed', 'landed'].includes(f.flightStatus.toLowerCase())
    );
  }

  this.totalItems = this.filteredFlights.length;
  this.totalPages = Math.ceil(this.totalItems / this.pageSize);

  this.setPageData();
}

onDateChange(value: any) {
  if(!value){
    this.filteredFlights = [...this.allFlights];
  }
  else{
    const selected = new Date(value);
    this.filteredFlights = this.allFlights.filter(f => {
      const dep = new Date(f.departureDateTime);
      return dep.toDateString() === selected.toDateString();
    });
  }
  this.currentPage = 1;
  this.totalItems = this.filteredFlights.length;
  this.totalPages = Math.ceil(this.totalItems / this.pageSize);
  this.setPageData();
}

applyStatusFilter(status: string | null){
  if(!status|| status === 'All Statuses'){
    this.filteredFlights = [...this.allFlights];
  }
  else{
    this.filteredFlights = this.allFlights.filter(f => f.flightStatus === status);
  }
  this.currentPage = 1;
  this.totalItems = this.filteredFlights.length;
  this.totalPages = Math.ceil(this.totalItems / this.pageSize);

  this.setPageData();
}

onRouteChange(value: any) {
  if (!value || value === 'All Routes') {
    this.filteredFlights = [...this.allFlights];
  } else {
    this.filteredFlights = this.allFlights.filter(f =>
      f.route?.routeCode === value
    );
  }

  this.currentPage = 1;
  this.totalItems = this.filteredFlights.length;
  this.totalPages = Math.ceil(this.totalItems / this.pageSize);
  this.setPageData();
}

setPageData() {

  const start = (this.currentPage - 1) * this.pageSize;
  const end = start + this.pageSize;

  this.flights = this.filteredFlights.slice(start, end);

}

onPageChange(page: number) {

  this.currentPage = page;

  this.setPageData();

}

selectFlight(flight: Flight) {
    this.selectedFlight = flight;
    this.isDrawerOpen = true;
  }

   getStatusClass(status: string): string {
    const map: Record<string, string> = {
      'OnTime':    's-scheduled',
      'Scheduled': 's-scheduled',
      'Boarding':  's-boarding',
      'InFlight':  's-inflight',
      'In Flight': 's-inflight',
      'Departed':  's-departed',
      'Landed':    's-landed',
      'Delayed':   's-delayed',
      'Cancelled': 's-cancelled',
    };
    return map[status] ?? 's-scheduled';
  }

onStatusClick(row: any) {

  const flight = this.flights.find(
    f => f.flightId === row.flightId
  );

  if (flight) {
    this.selectedFlight = flight;
    this.showModal('updateStatus');
  }

}

onAlertClick(row: any) {

  console.log("Alert clicked:", row);

}




  

}
