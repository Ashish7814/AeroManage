import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'airport-Network',
    loadComponent: () =>
      import('./airport-list/airport-list.component').then(
        (m) => m.AirportListComponent
      ),
    title: 'Airport-Network — AeroManage',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AirportsRoutingModule { }
