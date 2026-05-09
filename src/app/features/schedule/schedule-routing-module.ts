import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'schedule-template',
    loadComponent: () =>
      import('./template-list/template-list.component').then(
        (m) => m.TemplateListComponent
      ),
    title: 'Forgot Password — AeroManage',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ScheduleRoutingModule { }
