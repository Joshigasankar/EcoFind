import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductList } from '../product-list/product-list';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

}
