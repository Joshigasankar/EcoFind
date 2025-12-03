import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  apptitle = 'ECOFINDS';
  user = {
    email: '',
    password: ''
  };
  placeholderText = 'Enter your email';
  isLoading = false;
  errorMessage = '';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  loginUser() {
    if (!this.user.email || !this.user.password) {
      this.errorMessage = 'Please enter both email and password';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.user.email, this.user.password).subscribe({
      next: (response) => {
        if (response.success) {
          // Store token and user data
          this.authService.setToken(response.token);
          this.authService.setUser(response.user);
          
          alert(`Login successful! Welcome ${response.user.first_name || response.user.email}`);
          this.router.navigate(['/addproduct']);
        } else {
          this.errorMessage = response.message || 'Login failed';
          this.isLoading = false;
        }
      },
      error: (error) => {
        console.error('Login error:', error);
        this.errorMessage = error.error?.message || 'Failed to connect to server. Please check if backend is running.';
        this.isLoading = false;
      }
    });
  }
}

