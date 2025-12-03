import { Component } from '@angular/core';
import { Account } from '../account/account';
import { Sidebar } from '../sidebar/sidebar';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-account1',
  imports: [Account,Sidebar,RouterOutlet],
  templateUrl: './account1.html',
  styleUrl: './account1.css'
})
export class Account1 {

}
