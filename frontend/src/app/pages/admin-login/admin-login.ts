import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
 
@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-login.html',
  styleUrls: ['./admin-login.scss']
})
export class AdminLoginComponent {
  username = '';
  password = '';
  errorMessage = '';
 
  private readonly adminUsername = 'admin';
  private readonly adminPassword = 'admin123';
 
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}
 
  login(): void {
    const enteredUsername = this.username.trim();
    const enteredPassword = this.password.trim();
 
    if (!enteredUsername || !enteredPassword) {
      this.errorMessage = 'Please enter username and password';
      return;
    }
 
    if (
      enteredUsername === this.adminUsername &&
      enteredPassword === this.adminPassword
    ) {
      localStorage.setItem('isAdminLoggedIn', 'true');
      this.errorMessage = '';
      this.router.navigate(['/admin-dashboard']);
    } else {
      this.errorMessage = 'Invalid admin credentials';
    }
  }
}
 