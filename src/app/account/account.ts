import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-account',
  imports: [CommonModule],
  templateUrl: './account.html',
  styleUrl: './account.css'
})
export class Account implements OnInit {
  user: any = null;
  isLoading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadUserProfile();
  }

  loadUserProfile() {
    const currentUser = this.authService.getCurrentUser();
    
    if (!currentUser) {
      // Redirect to login if not authenticated
      this.router.navigate(['/login']);
      return;
    }

    this.isLoading = true;
    
    this.authService.getUserProfile(currentUser.id).subscribe({
      next: (response) => {
        if (response.success) {
          this.user = response.user;
          // Format full name
          this.user.fullName = `${response.user.first_name || ''} ${response.user.last_name || ''}`.trim();
        } else {
          this.errorMessage = response.message || 'Failed to load user profile';
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading profile:', error);
        this.errorMessage = 'Failed to load profile. Please check if backend is running.';
        this.isLoading = false;
        // Fallback to cached user data
        this.user = currentUser;
      }
    });
  }
}
