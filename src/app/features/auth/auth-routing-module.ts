import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [

  {
    path: 'login',
    loadComponent: () =>
      import('./login/login.component').then(
        (m) => m.LoginComponent
      ),
    title: 'Login — AeroManage',
  },
   {
    path: 'signup',
    loadComponent: () =>
      import('./register/register.component').then(
        (m) => m.RegisterComponent
      ),
    title: 'SignUp — AeroManage',
  },
   {
    path: 'forgot-password',
    loadComponent: () =>
      import('./forgot-password/forgot-password.component').then(
        (m) => m.ForgotPasswordComponent
      ),
    title: 'Forgot Password — AeroManage',
  },
  {
    path: 'confirm-password',
    loadComponent: () =>
      import('./confirm-password/confirm-password.component').then(
        (m) => m.ConfirmPasswordComponent
      ),
    title: 'Confirm Password — AeroManage',
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
