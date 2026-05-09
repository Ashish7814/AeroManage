import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { FooterComponent } from '../../../shared/components/footer/footer.component';
import { Flight } from '../../../shared/models/flight.model';
import { FlightService } from '../service/flight.service';
import { FlightDetailDrawerComponent } from '../modal/flight-detail-drawer/flight-detail-drawer.component';
import { AssignCrewComponent } from '../modal/assign-crew/assign-crew.component';
import { GateAssignmentComponent } from '../modal/gate-assignment/gate-assignment.component';
import { AddFlightsComponent } from '../modal/add-flights/add-flights.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-flight-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FlightDetailDrawerComponent,
    AssignCrewComponent,
    GateAssignmentComponent,
    AddFlightsComponent,
    FooterComponent
  ],
  templateUrl: './flight-dashboard.component.html',
  styleUrl: './flight-dashboard.component.css',
})
export class FlightDashboardComponent implements OnInit {

  flights: Flight[] = [];
  allFlights: Flight[] = [];
  selectedFlight: Flight | null = null;

  isDrawerOpen = false;
  isAssignCrewOpen = false;
  isGateAssignmentOpen = false;
  isAddFlightOpen = false;
  isUpdateStatusModalOpen = false;

  currentPage = 1;
  pageSize = 6;

  totalItems = 0;
  totalPages = 1;

  constructor(private flightService: FlightService, private cdr: ChangeDetectorRef, private router: Router) {}

  ngOnInit() {
  this.loadFlights();
}

  loadFlights() {
    this.flightService.getFlights().subscribe({
      next: (flights: Flight[]) => {
        console.log('Flights:', flights);   // should log the array
        this.allFlights = flights; 
        this.totalItems = flights.length;
            this.currentPage = 1; // reset page

        // calculate pages
        // this.totalPages = Math.ceil(this.totalItems / this.pageSize);
        this.totalPages = Math.ceil(this.totalItems / this.pageSize);

        // load first page
        this.setPageData(); 
        this.cdr.detectChanges();     
      },
      error: err => console.error(err)
    });
  }


  setPageData() {

    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;

    this.flights = this.allFlights.slice(start, end);

  }

  goToFlights() {
    this.router.navigate(['/flights/flight-details']); // navigate to /flights route
  }

  selectFlight(flight: Flight) {
      this.selectedFlight = flight;
      this.isDrawerOpen = true;
  }

  closeDrawer() {
    this.selectedFlight = null;
  }
  closeAssignCrew() {
    this.isAssignCrewOpen = false;
  }
  closeGateAssignment() {
    this.isGateAssignmentOpen = false;
  }
  closeAddFlight() {
    this.isAddFlightOpen = false;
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

}
