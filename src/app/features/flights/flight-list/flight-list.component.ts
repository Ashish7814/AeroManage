import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Flight } from '../../../shared/models/flight.model';

@Component({
  selector: 'app-flight-list.component',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    
  ],
  templateUrl: './flight-list.component.html',
  styleUrl: './flight-list.component.css',
})
export class FlightListComponent {

// flights: any[] = [];
//   allFlights: any[] = [];

// flights: Flight[] = [];
// allFlights: Flight[] = [];

//   loading = false;
//   error: string | null = null;

//   activeTab = 'All Flights';

//   // filters
//   searchCtrl = new FormControl('');
//   selectedStatus = '';
//   dateFilter = '';

//   statuses = ['All', 'Scheduled', 'Boarding', 'InFlight', 'Delayed', 'Completed', 'Cancelled'];

//   // pagination
//   page = 1;
//   pageSize = 5;
//   total = 0;
//   pageNumbers: number[] = [];

//   // drawer
//   drawerOpen = false;
//   selectedFlightId: number | null = null;

//   // modals
//   activeModal: string | null = null;
//   modalFlightId: number | null = null;

//   // ─────────────────────────────────────────
//   // INIT
//   // ─────────────────────────────────────────
//   ngOnInit() {
//     this.load();

//     this.searchCtrl.valueChanges.subscribe(() => {
//       this.applyFilters();
//     });
//   }

//   // ─────────────────────────────────────────
//   // LOAD (Mock for now)
//   // Replace with API call later
//   // ─────────────────────────────────────────
//   load() {
//   this.loading = true;
//   this.error = null;

//   setTimeout(() => {
//     try {
//       // const mock: Flight[] = [
//       //   {
//       //     id: 1,
//       //     flightNumber: 'AM204',
//       //     originCode: 'SIN',
//       //     originCity: 'Singapore',
//       //     destinationCode: 'DXB',
//       //     destinationCity: 'Dubai',
//       //     departureDateTime: new Date().toISOString(),
//       //     arrivalDateTime: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
//       //     aircraftType: 'Boeing 777',
//       //     aircraftId: 1,
//       //     totalSeats: 160,
//       //     availableSeats: 120,
//       //     status: 'Scheduled',
//       //     currency: 'USD',
//       //     departureGate: 'A12',
//       //     arrivalGate: 'B3',
//       //     basePrice: 850
//       //   },
//       //   {
//       //     id: 2,
//       //     flightNumber: 'AM305',
//       //     originCode: 'LHR',
//       //     originCity: 'London',
//       //     destinationCode: 'JFK',
//       //     destinationCity: 'New York',
//       //     departureDateTime: new Date().toISOString(),
//       //     arrivalDateTime: new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString(),
//       //     aircraftType: 'Airbus A350',
//       //     aircraftId: 2,
//       //     totalSeats: 128,
//       //     availableSeats: 98,
//       //     status: 'Delayed',
//       //     currency: 'USD',
//       //     departureGate: 'B4',
//       //     arrivalGate: 'C1',
//       //     basePrice: 950
//       //   }
//       // ];

//       // this.allFlights = mock;
//       // this.total = mock.length;
//       // this.applyFilters();
//     } catch {
//       this.error = 'Failed to load flights.';
//     }

//     this.loading = false;
//   }, 600);
// }

//   // ─────────────────────────────────────────
//   // FILTERING
//   // ─────────────────────────────────────────
//   applyFilters() {
//     let filtered = [...this.allFlights];

//     const search = this.searchCtrl.value?.toLowerCase();

//     if (search) {
//       // filtered = filtered.filter(f =>
//       //   f.flightNumber.toLowerCase().includes(search) ||
//       //   f.originCode.toLowerCase().includes(search) ||
//       //   f.destinationCode.toLowerCase().includes(search)
//       // );
//     }

//     if (this.selectedStatus) {
//       filtered = filtered.filter(f => f.status === this.selectedStatus);
//     }

//     if (this.dateFilter) {
//       // filtered = filtered.filter(f =>
//       //   new Date(f.departureDateTime).toDateString() ===
//       //   new Date(this.dateFilter).toDateString()
//       // );
//     }

//     this.total = filtered.length;

//     const start = (this.page - 1) * this.pageSize;
//     const end = start + this.pageSize;

//     this.flights = filtered.slice(start, end);

//     this.generatePageNumbers();
//   }

//   onStatusChange(status: string) {
//     this.selectedStatus = status;
//     this.page = 1;
//     this.applyFilters();
//   }

//   onDateChange(date: string) {
//     this.dateFilter = date;
//     this.page = 1;
//     this.applyFilters();
//   }

//   selectTab(tab: string) {
//     this.activeTab = tab;
//   }

//   // ─────────────────────────────────────────
//   // PAGINATION
//   // ─────────────────────────────────────────
//   generatePageNumbers() {
//     const totalPages = Math.ceil(this.total / this.pageSize);
//     this.pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
//   }

//   goToPage(p: number) {
//     if (p < 1 || p > this.pageNumbers.length) return;
//     this.page = p;
//     this.applyFilters();
//   }

//   // ─────────────────────────────────────────
//   // DRAWER
//   // ─────────────────────────────────────────
//   openDrawer(id: number) {
//     this.selectedFlightId = id;
//     this.drawerOpen = true;
//   }

//   closeDrawer() {
//     this.drawerOpen = false;
//     this.selectedFlightId = null;
//   }

//   onDrawerStatusUpdated() {
//     this.load();
//   }

//   // ─────────────────────────────────────────
//   // MODALS
//   // ─────────────────────────────────────────
//   showModal(type: string, flightId?: number) {
//     this.activeModal = type;
//     this.modalFlightId = flightId ?? null;
//   }

//   closeModal() {
//     this.activeModal = null;
//     this.modalFlightId = null;
//   }

//   onModalSuccess() {
//     this.closeModal();
//     this.load();
//   }

//   // ─────────────────────────────────────────
//   // HELPERS (Used in HTML)
//   // ─────────────────────────────────────────
//   trackByFlight(index: number, item: any) {
//     return item.id;
//   }

//   statusLabel(status: string) {
//     const map: any = {
//       Scheduled: 'Scheduled',
//       Boarding: 'Boarding',
//       InFlight: 'In Flight',
//       Delayed: 'Delayed',
//       Completed: 'Completed',
//       Cancelled: 'Cancelled'
//     };
//     return map[status] || status;
//   }

//   statusClass(status: string) {
//     return {
//       'status-scheduled': status === 'Scheduled',
//       'status-boarding': status === 'Boarding',
//       'status-inflight': status === 'InFlight',
//       'status-delayed': status === 'Delayed',
//       'status-completed': status === 'Completed',
//       'status-cancelled': status === 'Cancelled',
//     };
//   }
  
}
