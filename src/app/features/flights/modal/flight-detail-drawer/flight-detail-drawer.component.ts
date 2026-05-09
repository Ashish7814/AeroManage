import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { CrewMember, DelayHistory, Flight, FlightNotificationModel, FlightStatusHistory, PriceBreakdown, SeatBreakdown } from '../../../../shared/models/flight.model';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { UpdateFlightStatusComponent } from '../update-flight-status/update-flight-status.component';
import { FlightService } from '../../service/flight.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'app-flight-detail-drawer',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent
  ],
  templateUrl: './flight-detail-drawer.component.html',
  styleUrl: './flight-detail-drawer.component.css',
})
export class FlightDetailDrawerComponent {

  @Input() flight!: Flight;
  crew: CrewMember[] = [];
  statusHistory: FlightStatusHistory[] = [];
  notification: FlightNotificationModel[] = [];
  delayReason: DelayHistory[] = [];

  constructor(private flightService: FlightService, private cdr: ChangeDetectorRef) {}

  isOpen = true;

  isUpdateStatusModalOpen = false;

  @Output() close = new EventEmitter<void>();
  @Output() showModal = new EventEmitter<{ modal: string; flightId?: number }>();

  activeTab: 'overview' | 'crew' | 'history' | 'notifications' | 'delays' = 'overview';
  
  
  getCrewInitials(name: string): string {
  if (!name) return '';
    return name
      .split(' ')
      .map(n => n?.[0] || '')
      .join('')
      .toUpperCase();
  }

removeCrew(employeeId: number) {
  this.crew = this.crew.filter(c => c.flightCrewId !== employeeId);
}

// Open assign modal
// openModal(modalName: string) {
//   // implement your modal logic
// }
 
get activeNotificationsCount(): number {
  return this.notification?.filter(n => !n.isResolved).length || 0;
}

get resolvedNotificationsCount(): number {
  return this.notification?.filter(n => n.isResolved).length || 0;
}

  ngOnInit(): void {}

  switchTab(tab: 'overview' | 'crew' | 'history' | 'notifications' | 'delays') {
  this.activeTab = tab;

  if (this.activeTab === 'crew' && this.flight?.flightId) {
    this.loadCrew();
  }

  if (this.activeTab === 'history' && this.flight?.flightId) {
    this.loadStatusHistory();
  }

  if (this.activeTab === 'notifications' && this.flight?.flightId) {
    this.loadFlightNotification();
  }

  if (this.activeTab === 'delays' && this.flight?.flightId) {
    this.loadDelayReason();
  }

}

  closeDrawer() {
    this.close.emit();
  }

  // openModal(type: string) {
  //   console.log("Modal type:", type);

  // if (type === 'updateStatus') {
  //   this.isUpdateStatusModalOpen = true;
  // }
  // }

  openModal(type: string) {
  this.showModal.emit({
    modal: type,
    flightId: this.flight?.flightId
  });

}

  statusClass(status: string) {
    return {
      's-inflight': status === 'InFlight',
      's-boarding': status === 'Boarding',
      's-scheduled': status === 'Scheduled',
      's-delayed': status === 'Delayed',
      's-cancelled': status === 'Cancelled',
    };
  }

  closeUpdateStatusModal() {
    this.isUpdateStatusModalOpen = false;
  }
  
  loadCrew() {
    this.flightService.getFlightCrew(this.flight.flightId).subscribe({
      next: (crews: CrewMember[]) => {
        this.crew = crews;
        console.log(this.crew);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load crew', err);
      }
    });
  }

  loadStatusHistory(){
    this.flightService.getFlightStatus(this.flight.flightId).subscribe({
      next:(statusHistory: FlightStatusHistory[]) => {
        this.statusHistory = statusHistory;
        console.log(this.statusHistory);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load Status History', err);
      }
    });
  }

  loadFlightNotification(){
    this.flightService.getFlightNotification(this.flight.flightId).subscribe({
      next:(notification: FlightNotificationModel[]) => {
        this.notification = notification;
        console.log(this.notification);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load Notification', err);
      }
    });
  }

  loadDelayReason(){
    this.flightService.getDelayReason(this.flight.flightId).subscribe({
      next:(delayReason: DelayHistory[]) => {
        this.delayReason = delayReason;
        console.log(this.delayReason);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load Delay Reason', err);
      }
    });
  }

}

// next: (flights: Flight[]) => {
//       console.log('Flights:', flights);   // should log the array
//       this.flights = flights; 
//       this.totalItems = flights.length;

//       // calculate pages
//       this.totalPages = Math.ceil(this.totalItems / this.pageSize);

//       // load first page
//       this.setPageData(); 
//       this.cdr.detectChanges();           // ← assign directly, NOT res.data
//     },

