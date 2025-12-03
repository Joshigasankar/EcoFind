import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Prdtservice } from '../prdtservice';
@Component({
  selector: 'app-product-list',
  imports: [FormsModule,CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {
  products: any[] = [];
  constructor(private productService: Prdtservice) {}

  ngOnInit(): void {
    this.productService.getproducts().subscribe(response => {
      if (response.success) {
        this.products = response.products;
      } else {
        console.error('Error loading products:', response.message);
        this.products = [];
      }
    }, error => {
      console.error('Error fetching products:', error);
      this.products = [];
    });
  }


}
