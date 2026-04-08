import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
 
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private adminKey = 'isAdminLoggedIn';
  private userKey = 'isUserLoggedIn';
  private userEmailKey = 'userEmail';
  private tokenKey = 'userToken';
 
  private baseUrl = 'http://localhost:5056/api/Auth';
 
  constructor(private http: HttpClient) {}
 
  // ================= ADMIN =================
 
  login(username: string, password: string): boolean {
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem(this.adminKey, 'true');
      return true;
    }
    return false;
  }
 
  logout(): void {
    localStorage.removeItem(this.adminKey);
  }
 
  isLoggedIn(): boolean {
    return localStorage.getItem(this.adminKey) === 'true';
  }
 
  // ================= USER LOGIN =================
 
  loginApi(email: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/login`, { email, password }).pipe(
      tap((response: any) => {
        localStorage.setItem(this.userKey, 'true');
        localStorage.setItem(this.userEmailKey, email);
 
        if (response?.token) {
          localStorage.setItem(this.tokenKey, response.token);
        } else if (response?.jwt) {
          localStorage.setItem(this.tokenKey, response.jwt);
        } else if (response?.accessToken) {
          localStorage.setItem(this.tokenKey, response.accessToken);
        }
 
        const existingProfile = this.getProfile(email);
        if (!existingProfile) {
          this.saveProfile(
            {
              name: email.split('@')[0],
              email: email,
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
            },
            email
          );
        }
      })
    );
  }
 
  register(userData: {
    name: string;
    email: string;
    password: string;
  }): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/register`, userData).pipe(
      tap(() => {
        // sirf register
      })
    );
  }
 
  userLogout(): void {
    localStorage.removeItem(this.userKey);
    localStorage.removeItem(this.userEmailKey);
    localStorage.removeItem(this.tokenKey);
  }
 
  isUserLoggedIn(): boolean {
    return localStorage.getItem(this.userKey) === 'true';
  }
 
  getLoggedInUserEmail(): string {
    return localStorage.getItem(this.userEmailKey) || '';
  }
 
  getToken(): string {
    return localStorage.getItem(this.tokenKey) || '';
  }
 
  // ================= USER-SPECIFIC STORAGE =================
 
  private normalizeEmail(email: string): string {
    return (email || '').trim().toLowerCase();
  }
 
  private getEmailForStorage(optionalEmail?: string): string {
    const email = optionalEmail || this.getLoggedInUserEmail();
    return this.normalizeEmail(email);
  }
 
  private getProfileKey(optionalEmail?: string): string {
    const email = this.getEmailForStorage(optionalEmail);
    return email ? `profileData_${email}` : 'profileData_guest';
  }
 
  getUserStorageKey(baseKey: string, optionalEmail?: string): string {
    const email = this.getEmailForStorage(optionalEmail);
    return email ? `${baseKey}_${email}` : `${baseKey}_guest`;
  }
 
  // ================= PROFILE =================
 
  getProfile(optionalEmail?: string): any {
    const key = this.getProfileKey(optionalEmail);
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  }
 
  saveProfile(profile: any, optionalEmail?: string): void {
    const email = this.getEmailForStorage(optionalEmail || profile?.email);
    const key = email ? `profileData_${email}` : this.getProfileKey();
    localStorage.setItem(key, JSON.stringify(profile));
  }
}
 