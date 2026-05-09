import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputFieldComponent } from '../../../shared/components/input-field/input-field.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { FormCardComponent } from '../../../shared/components/form-card/form-card.component';
import { Router, RouterModule } from '@angular/router';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { finalize } from 'rxjs';
import { AuthService } from '../service/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    FormCardComponent,
    InputFieldComponent,
    ButtonComponent,
    LoaderComponent,
  ],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
})
export class ForgotPasswordComponent {

  forgotForm: FormGroup;
  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(private fb: FormBuilder, private api: AuthService, private router: Router) {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }


  getControl(email: string): FormControl {
    return this.forgotForm.get(email) as FormControl;
  }

  isInvalid(field: string): boolean {
    const c = this.forgotForm.get(field);
    return !!(c && c.invalid && (c.dirty || c.touched));
  }

  onSubmit() {
    if (this.forgotForm.invalid) {
      this.forgotForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const payload = { email: this.forgotForm.value.email };

    this.api.forgotPassword(payload)
     .pipe(finalize(() => this.loading = false))
     .subscribe({
      next: (res: any) => {
        if (!res.success || !res.data) {
          this.errorMessage = res.message || 'Password reset failed';
          return;
        }
        this.api.saveAuthData(res.data);
        this.successMessage = res.message || 'Password reset successful! Redirecting...';
        setTimeout(() => this.router.navigate(['/auth/dashboard']), 1000);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || err.error?.errors?.[0] || 'Password reset failed';
      }
    });
  }

}
