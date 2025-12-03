import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Prdtservice } from '../prdtservice';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-addproduct',
  imports: [CommonModule, FormsModule],
  templateUrl: './addproduct.html',
  styleUrl: './addproduct.css'
})
export class Addproduct {
  product = {
    title: '',
    description: '',
    category: '',
    price: 0,
    imageUrl: ''
  };
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private productService: Prdtservice,
    private authService: AuthService,
    private router: Router
  ) {}

  submitProduct() {
    // Validate required fields
    if (!this.product.title || !this.product.price) {
      this.errorMessage = 'Please provide title and price';
      return;
    }

    if (this.product.price <= 0) {
      this.errorMessage = 'Price must be greater than 0';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    // Get current user ID if logged in
    const currentUser = this.authService.getCurrentUser();
    const productData = {
      ...this.product,
      userId: currentUser ? currentUser.id : null
    };

    this.productService.createProduct(productData).subscribe({
      next: (response) => {
        if (response.success) {
          this.successMessage = `Product "${this.product.title}" added successfully!`;
          // Reset form after a delay
          setTimeout(() => {
            this.product = {
              title: '',
              description: '',
              category: '',
              price: 0,
              imageUrl: ''
            };
            this.successMessage = '';
          }, 2000);
        } else {
          this.errorMessage = response.message || 'Failed to add product';
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error adding product:', error);
        this.errorMessage = error.error?.message || 'Failed to add product. Please check if backend is running.';
        this.isLoading = false;
      }
    });
  }
}
