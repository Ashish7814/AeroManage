import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { FormCardComponent } from '../../../shared/components/form-card/form-card.component';
import { PasswordFieldComponent } from '../../../shared/components/password-field/password-field.component';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { finalize } from 'rxjs';
import { AuthService } from '../service/auth.service';

// export const passwordMatchValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
//   const password        = group.get('password')?.value;
//   const confirmPassword = group.get('confirmPassword')?.value;
//   return password && confirmPassword && password !== confirmPassword
//     ? { passwordMismatch: true }
//     : null;
// };

@Component({
  selector: 'app-confirm-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    FormCardComponent,
    ButtonComponent,
    PasswordFieldComponent,
    LoaderComponent,
  ],
  templateUrl: './confirm-password.component.html',
  styleUrl: './confirm-password.component.css',
})
export class ConfirmPasswordComponent {

  confirmForm: FormGroup;
  loading       = false;
  successMessage = '';
  errorMessage   = '';

  constructor(private fb: FormBuilder, private api: AuthService, private router: Router) {
    this.confirmForm = this.fb.group(
      {
        password: ['', [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
        ]],
        confirmPassword: ['', Validators.required],
      },
      { validators: this.passwordMatchValidator }
    );
  }

  getControl(email: string): FormControl {
    return this.confirmForm.get(email) as FormControl;
  }

  get passwordMismatch(): boolean {
    return this.confirmForm.hasError('passwordMismatch') &&
      (this.getControl('confirmPassword').dirty || this.getControl('confirmPassword').touched);
  }


  passwordMatchValidator(group: FormGroup) {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    return password && confirmPassword && password !== confirmPassword
      ? { passwordMismatch: true }
      : null;
  }
  onSubmit() {
    if (this.confirmForm.invalid) {
      this.confirmForm.markAllAsTouched();
      return;
    }

    this.loading = true;
     this.errorMessage = '';
    this.successMessage = '';

    // const payload = { password: this.confirmForm.value.password };
    const payload = { ...this.confirmForm.value || null };
    console.log('Reset password payload:', payload);

    this.api.confirmPassword(payload)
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
