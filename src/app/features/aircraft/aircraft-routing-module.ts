import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'aircraft-fleet',
    loadComponent: () =>
      import('./aircraft-detail/aircraft-detail.component').then(
        (m) => m.AircraftDetailComponent
      ),
    title: 'Aircraft-Fleet — AeroManage',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AircraftRoutingModule { }
