import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {path: 'start-booking', loadComponent: () => import('./booking-container/booking-container.component').then(m => m.BookingContainerComponent), title: 'Start Booking — AeroManage'},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BookingRoutingModule { }
