import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'manager-layout',
    loadComponent: () =>
      import('./operation-manager/operation-manager.component').then(
        (m) => m.OperationManagerComponent
      ),
    title: 'Manager layout — AeroManage',
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StaffLayoutRoutingModule { }
