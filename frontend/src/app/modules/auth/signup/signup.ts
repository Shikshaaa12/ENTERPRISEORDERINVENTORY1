import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { ToastService } from '../../../services/toast.service';
import  {TranslatePipe} from'../../../shared/pipes/translate.pipe';
import  {LanguageService} from '../../../services/language.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './signup.html',
  styleUrls: ['./signup.scss']
})
export class SignupComponent {
  user = {
    name: '',
    email: '',
    password: ''
  };
 
  confirmPassword = '';
  isLoading = false;
  showPassword = false;
  showConfirmPassword = false;
  acceptTerms = true;
  errorMessage = '';
 
  constructor(
    private authService: AuthService,
    private router: Router,
    private toast: ToastService,
    public languageService: LanguageService
  ) {}
 
  goToLogin(): void {
    this.router.navigate(['/user-login']);
  }
 
  goToHome(): void {
    this.router.navigate(['/home']);
  }
 
  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
 
  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }
 
  getPasswordStrength(): string {
    const password = this.user.password || '';
 
    if (password.length === 0) return '';
    if (password.length < 4) return 'weak';
    if (password.length < 8) return 'medium';
 
    let score = 0;
 
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
 
    if (password.length >= 8 && score >= 3) return 'strong';
    return 'medium';
  }
 
  isPasswordValid(): boolean {
    const password = this.user.password || '';
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=<>?/{}[\]~`|\\:;"',.]).{8,}$/.test(password);
  }
 
  signupUser(): void {
    this.errorMessage = '';
 
    if (!this.user.name || !this.user.email || !this.user.password || !this.confirmPassword) {
      this.errorMessage = 'Please fill all fields';
      this.toast.info('Please fill all fields');
      return;
    }
 
    if (!this.acceptTerms) {
      this.errorMessage = 'Please accept Terms of Use and Privacy Policy';
      this.toast.info(this.errorMessage);
      return;
    }
 
    if (!this.isPasswordValid()) {
      this.errorMessage =
        'Password must be at least 8 characters and include uppercase, lowercase, number and special character';
      this.toast.info(this.errorMessage);
      return;
    }
 
    if (this.user.password !== this.confirmPassword) {
      this.errorMessage = 'Password and Confirm Password do not match';
      this.toast.info(this.errorMessage);
      return;
    }
 
    this.isLoading = true;
 
    this.authService.register({
      name: this.user.name,
      email: this.user.email,
      password: this.user.password
    }).subscribe({
      next: () => {
        this.isLoading = false;
        this.toast.success('Account created successfully');
        this.router.navigate(['/user-login']);
      },
      error: (err: any) => {
        this.isLoading = false;
        this.errorMessage = err?.error?.message || 'Signup failed';
        this.toast.info(this.errorMessage);
      }
    });
  }
}
 