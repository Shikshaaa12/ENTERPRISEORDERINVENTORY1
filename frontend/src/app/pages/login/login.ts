import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
 
@Component({
  selector: 'app-user-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class UserLoginComponent {
  email: string = '';
  password: string = '';
  isLoading: boolean = false;
 
  constructor(
    private authService: AuthService,
    private router: Router,
    private toast:  ToastService,
  
  ) {}
 
  loginUser(): void {
    if (!this.email || !this.password) {
      this.toast.info('Please enter email and password');
      return;
    }
 
    this.isLoading = true;
 
    this.authService.loginApi(this.email, this.password).subscribe({
      next: (response: any) => {
        const existingProfile = this.authService.getProfile();
 
        if (!existingProfile) {
          this.authService.saveProfile({
            name: this.email.split('@')[0],
            email: this.email,
            phone: '',
            gender: '',
            dob: '',
            topSize: '',
            bottomSize: '',
            shoeSize: '',
            skinType: 'Normal',
            hairType: 'Straight',
            beautyPreference: 'Minimal',
            address: 'Lucknow, Uttar Pradesh',
            city: 'Lucknow',
            pincode: '226001',
            walletBalance: 0,
            savedPaymentMethod: 'UPI',
            rewardPoints: 120,
            emailNotifications: true,
            orderNotifications: true,
            offerNotifications: false
          });
        }
 
        this.isLoading = false;
        this.toast.success(response?.message || 'User login successful');
        this.router.navigate(['/profile']);
      },
      error: (error: any) => {
        this.isLoading = false;
        this.toast.error(error?.error?.message || 'Login failed');
      }
    });
  }
}
 