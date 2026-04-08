import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import  {TranslatePipe} from'../../shared/pipes/translate.pipe';
import  {LanguageService} from '../../services/language.service';
@Component({
  selector: 'app-user-login',
  standalone: true,
  imports: [CommonModule, FormsModule,TranslatePipe],
  templateUrl: './user-login.html',
  styleUrls: ['./user-login.scss']
})
export class UserLoginComponent {
  email = '';
  password = '';
  showPassword = false;
  acceptTerms = true;
  isLoading = false;
 
  constructor(
    private authService: AuthService,
    private router: Router,
    private toast: ToastService,
    public languageService: LanguageService
  ) {}
 
  goToHome(): void {
    this.router.navigate(['/home']);
  }
 
  goToSignup(): void {
    this.router.navigate(['/signup']);
  }
 
  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
 
  loginUser(): void {
    if (!this.email || !this.password) {
      this.toast.info('Please enter email and password');
      return;
    }
 
    if (!this.acceptTerms) {
      this.toast.info('Please accept Terms of Use and Privacy Policy');
      return;
    }
 
    this.isLoading = true;
 
    this.authService.loginApi(this.email, this.password).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        this.toast.success(response?.message || 'Login successful');
        this.router.navigate(['/home']);
      },
      error: (err: any) => {
        this.isLoading = false;
        this.toast.info(err?.error?.message || 'Login failed');
      }
    });
  }
}
 