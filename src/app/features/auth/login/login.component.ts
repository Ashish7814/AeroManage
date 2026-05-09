import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { FormCardComponent } from '../../../shared/components/form-card/form-card.component';
import { InputFieldComponent } from '../../../shared/components/input-field/input-field.component';
import { PasswordFieldComponent } from '../../../shared/components/password-field/password-field.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { AuthService } from '../service/auth.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
    imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    FormCardComponent,
    InputFieldComponent,
    PasswordFieldComponent,
    ButtonComponent,
    LoaderComponent,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  loginForm: FormGroup;
  loading = false;
  errorMessage = '';

  constructor(private fb: FormBuilder, public router: Router, private api: AuthService) {
    this.loginForm = this.fb.group({
      email:    ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }
  
  getControl(name: string): FormControl {
    return this.loginForm.get(name) as FormControl;
  }

  onSubmit() {
  if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched();
    return;
  }

  // this.loading = true;
  this.errorMessage = '';


  this.api.login(this.loginForm.value)
    .pipe(
      finalize(() => {
        this.loading = true; 
      })
    )
    .subscribe({
      next: (res: any) => {
        if (!res.success == true || !res.data) {
          this.errorMessage = res.message || 'Login failed';
          return;
        }

        this.api.saveAuthData(res.data);
        this.router.navigate(['/dashboard']);
      },
       error: (err) => {
        if (err.status === 401) {
          // this.loading = false;
          this.errorMessage = 'Invalid email or password';
        } else {
          // this.loading = false;
          this.errorMessage = 'Server error. Please try again.';
        }
      }
    });
}
}


