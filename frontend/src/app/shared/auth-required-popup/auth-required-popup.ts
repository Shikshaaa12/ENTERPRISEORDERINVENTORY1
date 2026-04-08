import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
 
@Component({
  selector: 'app-auth-required-popup',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './auth-required-popup.html',
  styleUrls: ['./auth-required-popup.scss']
})
export class AuthRequiredPopupComponent {
  @Output() closePopup = new EventEmitter<void>();
 
  constructor(private router: Router) {}
 
  close(): void {
    this.closePopup.emit();
  }
 
  goToLogin(): void {
    this.close();
    this.router.navigate(['/user-login']);
  }
 
  goToSignup(): void {
    this.close();
    this.router.navigate(['/signup']);
  }
}