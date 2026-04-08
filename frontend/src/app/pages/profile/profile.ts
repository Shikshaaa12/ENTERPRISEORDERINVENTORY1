import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
 
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class ProfileComponent implements OnInit {
  isLoggedIn = false;
  loggedInEmail = '';
  userProfile: any = null;
 
  openSettings = false;
  openPayments = false;
  openRewards = false;
 
  activeTab: 'basics' | 'size' | 'skinHair' = 'basics';
 
  constructor(
    private authService: AuthService,
    private router: Router,
    private toast: ToastService
  ) {}
 
  ngOnInit(): void {
    this.refreshProfileState();
  }
 
  refreshProfileState(): void {
    this.isLoggedIn = this.authService.isUserLoggedIn();
    this.loggedInEmail = this.authService.getLoggedInUserEmail();
    this.userProfile = this.authService.getProfile();
 
    if (!this.userProfile && this.isLoggedIn) {
      this.userProfile = {
        name: this.loggedInEmail ? this.loggedInEmail.split('@')[0] : 'User',
        email: this.loggedInEmail || '',
        phone: '',
        gender: '',
        dob: '',
        address: '',
        city: '',
        pincode: '',
        topSize: '',
        bottomSize: '',
        shoeSize: '',
        skinType: '',
        hairType: '',
        beautyPreference: '',
        savedPaymentMethod: '',
        walletBalance: 0,
        rewardPoints: 0,
        emailNotifications: true,
        orderNotifications: true,
        offerNotifications: false
      };
    }
 
    if (!this.isLoggedIn) {
      this.userProfile = null;
      this.openSettings = false;
      this.openPayments = false;
      this.openRewards = false;
      this.activeTab = 'basics';
    }
  }
 
  setActiveTab(tab: 'basics' | 'size' | 'skinHair'): void {
    this.activeTab = tab;
  }
 
  getUserInitial(): string {
    if (this.userProfile?.name) {
      return this.userProfile.name.charAt(0).toUpperCase();
    }
 
    if (this.loggedInEmail) {
      return this.loggedInEmail.charAt(0).toUpperCase();
    }
 
    return 'U';
  }
 
  goToLogin(): void {
    this.router.navigate(['/user-login']);
  }
 
  goToSignup(): void {
    this.router.navigate(['/signup']);
  }
 
  logout(): void {
    this.authService.userLogout();
    this.toast.info('Logged out successfully');
    this.refreshProfileState();
    this.router.navigate(['/profile']);
  }
 
  saveProfile(): void {
    if (!this.isLoggedIn) {
      this.toast.info('Please login first');
      this.router.navigate(['/user-login']);
      return;
    }
 
    this.authService.saveProfile(this.userProfile);
    this.toast.success('Profile saved successfully');
  }
 
  openOrders(): void {
    if (!this.isLoggedIn) {
      this.toast.info('Please login to view your orders');
      this.router.navigate(['/user-login']);
      return;
    }
 
    this.router.navigate(['/my-orders']);
  }
 
  openWishlist(): void {
    if (!this.isLoggedIn) {
      this.toast.info('Please login to view your wishlist');
      this.router.navigate(['/user-login']);
      return;
    }
 
    this.router.navigate(['/wishlist']);
  }
 
  togglePayments(): void {
    if (!this.isLoggedIn) {
      this.toast.info('Please login to view payments');
      this.router.navigate(['/user-login']);
      return;
    }
 
    this.openPayments = !this.openPayments;
  }
 
  toggleRewards(): void {
    if (!this.isLoggedIn) {
      this.toast.info('Please login to view rewards');
      this.router.navigate(['/user-login']);
      return;
    }
 
    this.openRewards = !this.openRewards;
  }
 
  toggleSettings(): void {
    this.openSettings = !this.openSettings;
  }
 
  openFaq(): void {
    this.toast.info('FAQs section opened');
  }
 
  openAboutUs(): void {
    this.toast.info('About Us section opened');
  }
 
  openTerms(): void {
    this.toast.info('Terms of Use section opened');
  }
 
  openPrivacy(): void {
    this.toast.info('Privacy Policy section opened');
  }
 
  openGrievance(): void {
    this.toast.info('Grievance Redressal section opened');
  }
 
  openPrivacyCenter(): void {
    this.toast.info('Privacy Center section opened');
  }
}
 