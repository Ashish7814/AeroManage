import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
   {
    path: 'flight-dashboard',
    loadComponent: () =>
      import('./flight-dashboard/flight-dashboard.component').then(
        (m) => m.FlightDashboardComponent
      ),
    title: 'Forgot Password — AeroManage',
  },
    {
    path: 'flight-details',
    loadComponent: () =>
      import('./flight-detail/flight-detail.component').then(
        (m) => m.FlightDetailComponent
      ),
    title: 'Forgot Password — AeroManage',
  },
  {
    path: 'flight-history',
    loadComponent: () =>
      import('./flight-history/flight-history.component').then(
        (m) => m.FlightHistoryComponent
      ),
    title: 'Forgot Password — AeroManage',
  },
    {
    path: 'flight-drawer',
    loadComponent: () =>
      import('./modal/flight-detail-drawer/flight-detail-drawer.component').then(
        (m) => m.FlightDetailDrawerComponent
      ),
    title: 'Forgot Password — AeroManage',
  },
  {
    path: 'flight-list',
    loadComponent: () =>
      import('./flight-list/flight-list.component').then(
        (m) => m.FlightListComponent
      ),
    title: 'Forgot Password — AeroManage',
  },
  {
    path: 'flight-search',
    loadComponent: () =>
      import('./flight-search/flight-search.component').then(
        (m) => m.FlightSearchComponent
      ),
    title: 'Forgot Password — AeroManage',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FlightsRoutingModule { }
