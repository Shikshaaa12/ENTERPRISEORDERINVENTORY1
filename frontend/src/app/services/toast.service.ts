import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
 
export interface ToastMessage {
  text: string;
  type: 'success' | 'error' | 'info';
}
 
@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private toastSubject = new BehaviorSubject<ToastMessage | null>(null);
  currentToast$ = this.toastSubject.asObservable();
 
  private timeoutId: any = null;
 
  constructor(private ngZone: NgZone) {}
 
  show(text: string, type: 'success' | 'error' | 'info' = 'info'): void {
    this.clear();
    this.toastSubject.next({ text, type });
 
    this.timeoutId = setTimeout(() => {
      this.ngZone.run(() => {
        this.toastSubject.next(null);
        this.timeoutId = null;
      });
    }, 2500);
  }
 
  success(text: string): void {
    this.show(text, 'success');
  }
 
  error(text: string): void {
    this.show(text, 'error');
  }
 
  info(text: string): void {
    this.show(text, 'info');
  }
 
  clear(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
    this.toastSubject.next(null);
  }
}
 