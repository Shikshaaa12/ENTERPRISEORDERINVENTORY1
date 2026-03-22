import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  template: `
    <nav style="position:sticky; top:0; z-index:1000; display:flex; justify-content:space-between; align-items:center; padding:18px 32px; background:linear-gradient(to right, #111827, #312e81); color:white; box-shadow:0 10px 24px rgba(0,0,0,0.18);">
      <div style="display:flex; align-items:center; gap:12px;">
        <div style="font-size:28px;">🚀</div>
        <h2 style="margin:0; font-size:24px;">Enterprise Order & Inventory</h2>
      </div>

      <div style="display:flex; gap:18px; align-items:center; flex-wrap:wrap;">
        <a routerLink="/" style="color:white; text-decoration:none; font-weight:700;">Home</a>
        <a routerLink="/products" style="color:white; text-decoration:none; font-weight:700;">Products</a>
        <a routerLink="/orders" style="color:white; text-decoration:none; font-weight:700;">Create Order</a>
        <a routerLink="/my-orders" style="color:white; text-decoration:none; font-weight:700;">My Orders</a>
        <a routerLink="/admin-products" style="color:white; text-decoration:none; font-weight:700;">Admin Products</a>

        <span *ngIf="isLoggedIn()" style="background:rgba(255,255,255,0.12); padding:10px 14px; border-radius:999px; font-weight:700;">
          👤 {{ getUserEmail() }}
        </span>

        <a *ngIf="!isLoggedIn()" routerLink="/login"
           style="padding:10px 16px; background:#4f46e5; color:white; text-decoration:none; border-radius:12px; font-weight:700;">
          Login
        </a>

        <button *ngIf="isLoggedIn()"
                (click)="logout()"
                style="background:#ff5e62; color:white; border:none; padding:10px 16px; border-radius:12px; cursor:pointer; font-weight:700;">
          Logout
        </button>
      </div>
    </nav>

    <router-outlet></router-outlet>

    <footer style="text-align:center; padding:22px; background:#111827; color:white; font-size:15px;">
      © 2026 Enterprise Order & Inventory Microservices POC
    </footer>
  `
})
export class AppComponent {
  constructor(private router: Router) { }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getUserEmail(): string {
    const token = localStorage.getItem('token');
    if (!token) return '';

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] || '';
    } catch {
      return '';
    }
  }

  logout(): void {
    localStorage.removeItem('token');
    alert('Logged out successfully');
    this.router.navigate(['/login']);
  }
}
