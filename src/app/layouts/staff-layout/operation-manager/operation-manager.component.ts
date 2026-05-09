import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SidebarComponent } from '../../../shared/components/sidebar/sidebar.component';
import { HeaderComponent } from '../../../shared/components/header/header.component';
import { FlightDashboardComponent } from '../../../features/flights/flight-dashboard/flight-dashboard.component';

@Component({
  selector: 'app-operation-manager.component',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SidebarComponent,
    HeaderComponent,
    FlightDashboardComponent
  ],
  templateUrl: './operation-manager.component.html',
  styleUrl: './operation-manager.component.css',
})
export class OperationManagerComponent {

   sidebarData = {
    appName: 'AeroManage',
    appSub: 'Ops Center',
    user: {
      name: 'Arjun Kumar',
      role: 'ADMIN',
      initials: 'AK'
    },
    flightBadge: 3,
    menu: [
      // { label: 'Dashboard', icon: '⬡', route: 'dashboard', active: true },
      // { label: 'Flight Management', icon: '🛫', route: 'flights', badge: 3 },
      // { label: 'Schedule Templates', icon: '📅', route: 'schedule' },
      // { label: 'Aircraft Fleet', icon: '✈', route: 'aircraft' },
      // { label: 'Airports', icon: '🏢', route: 'airports' },
      // { label: 'Flight Search', icon: '🔍', route: 'search' }
      { category: 'OVERVIEW', label: 'Dashboard', icon: '⬡', route: 'dashboard', active: true },
      { category: 'OPERATIONS', label: 'Flight Management', icon: '🛫', route: 'flights', badge: 3 },
      { category: 'OPERATIONS', label: 'Schedule Templates', icon: '📅', route: 'schedule' },
      { category: 'RESOURCES', label: 'Aircraft Fleet', icon: '✈', route: 'aircraft' },
      { category: 'RESOURCES', label: 'Airports', icon: '🏢', route: 'airports' },
      { category: 'PUBLIC', label: 'Flight Search', icon: '🔍', route: 'search' }
    ]
  };
  isCollapsed = false;

toggleSidebar() {
  this.isCollapsed = !this.isCollapsed;
}

}
