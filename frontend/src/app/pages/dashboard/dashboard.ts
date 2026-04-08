import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar';
 
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent {
  stats = [
    { label: 'Total Products', value: 124 },
    { label: 'Total Orders', value: 86 },
    { label: 'Wishlist Items', value: 34 },
    { label: 'Electronics Items', value: 27 }
  ];
 
  quickLinks = [
    { label: 'Go to Home', route: '/' },
    { label: 'View Products', route: '/products' },
    { label: 'My Orders', route: '/my-orders' },
    { label: 'Wishlist', route: '/wishlist' },
    { label: 'Profile', route: '/profile' }
  ];
}
 