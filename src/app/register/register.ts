import { Component, NgModule } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  regForm: FormGroup;
  submitted = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.regForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: [''],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      bio: [''],
      category: ['', Validators.required],
      location: [''],
      tags: [''],
      password: ['', [Validators.required, Validators.minLength(6)]],
      terms: [false, Validators.requiredTrue]
    });
  }

  get f() { return this.regForm.controls; }

  onSubmit() {
    this.submitted = true;
    this.errorMessage = '';
    this.successMessage = '';

    if (this.regForm.invalid) return;

    this.isLoading = true;

    // Prepare registration data
    const registrationData = {
      firstName: this.regForm.value.firstName,
      lastName: this.regForm.value.lastName,
      email: this.regForm.value.email,
      phone: this.regForm.value.phone,
      bio: this.regForm.value.bio,
      category: this.regForm.value.category,
      location: this.regForm.value.location,
      tags: this.regForm.value.tags,
      password: this.regForm.value.password
    };

    this.authService.register(registrationData).subscribe({
      next: (response) => {
        if (response.success) {
          this.successMessage = 'Registration successful! Redirecting to login...';
          setTimeout(() => {
            this.regForm.reset();
            this.submitted = false;
            this.router.navigate(['/login']);
          }, 2000);
        } else {
          this.errorMessage = response.message || 'Registration failed';
          this.isLoading = false;
        }
      },
      error: (error) => {
        console.error('Registration error:', error);
        this.errorMessage = error.error?.message || 'Failed to register. Please check if backend is running.';
        this.isLoading = false;
      }
    });
  }
}