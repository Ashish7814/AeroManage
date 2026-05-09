import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { PasswordFieldComponent } from '../../../shared/components/password-field/password-field.component';
import { InputFieldComponent } from '../../../shared/components/input-field/input-field.component';
import { FormCardComponent } from '../../../shared/components/form-card/form-card.component';
import { CommonModule } from '@angular/common';
import { SelectFieldComponent } from '../../../shared/components/select-field/select-field.component';
import { AuthService } from '../service/auth.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-register',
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
    SelectFieldComponent
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {

  registerForm: FormGroup;
  loading = false;
  successMessage = '';
  errorMessage = '';
  genderOptions = ['Male', 'Female', 'Other'];

  constructor(private fb: FormBuilder, private router: Router, private api: AuthService) {
    this.registerForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(100)]],
      lastName:  ['', [Validators.required, Validators.maxLength(100)]],
      email:     ['', [Validators.required, Validators.email]],
      password:  ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/)
      ]],
      // phoneNumber: ['',[Validators.pattern(/^\+?[0-9\s\-().]{7,20}$/)]],
      phoneNumber: ['', [Validators.pattern(/^\+?\d{10,15}$/)]],
      dateOfBirth: ['', Validators.required],
      gender: ['', Validators.required],
      roleId: [2]
    });
  }

   
   getControl(name: string): FormControl {
    return this.registerForm.get(name) as FormControl;
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const payload = { ...this.registerForm.value, dateOfBirth: this.registerForm.value.dateOfBirth || null };

    this.api.register(payload)
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: (res: any) => {
          if (!res.success || !res.data) {
            this.errorMessage = res.message || 'Registration failed';
            return;
          }

          this.api.saveAuthData(res.data);
          this.successMessage = res.message || 'Registration successful! Redirecting...';

          setTimeout(() => this.router.navigate(['/auth/dashboard']), 1000);
        },
        error: (err) => {
          this.errorMessage = err.error?.message || err.error?.errors?.[0] || 'Registration failed';
        }
      });
  }

}
