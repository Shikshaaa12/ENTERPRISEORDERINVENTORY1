import { CommonModule } from '@angular/common';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { ProductService, ProductItem } from '../../services/product.service';
import { LanguageService } from '../../services/language.service';
import { TranslatePipe } from '../pipes/translate.pipe';
import { AuthService } from '../../services/auth.service';
 
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive, TranslatePipe],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class NavbarComponent implements OnInit, OnDestroy {
  searchText: string = '';
  suggestions: ProductItem[] = [];
  showSuggestions: boolean = false;
  allProducts: ProductItem[] = [];
 
  bagCount: number = 0;
  wishlistCount: number = 0;
 
  private routerSubscription?: Subscription;
 
  constructor(
    private router: Router,
    private productService: ProductService,
    private authService: AuthService,
    public languageService: LanguageService
  ) {}
 
  ngOnInit(): void {
    this.allProducts = this.productService.getProducts();
 
    this.updateBagCount();
    this.updateWishlistCount();
 
    window.addEventListener('bagUpdated', this.handleBagUpdate);
    window.addEventListener('wishlistUpdated', this.handleWishlistUpdate);
 
    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateBagCount();
        this.updateWishlistCount();
      });
  }
 
  ngOnDestroy(): void {
    window.removeEventListener('bagUpdated', this.handleBagUpdate);
    window.removeEventListener('wishlistUpdated', this.handleWishlistUpdate);
 
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }
 
  handleBagUpdate = (): void => {
    this.updateBagCount();
  };
 
  handleWishlistUpdate = (): void => {
    this.updateWishlistCount();
  };
 
  updateBagCount(): void {
    const bagKey = this.authService.getUserStorageKey('bagItems');
    const bagItems = JSON.parse(localStorage.getItem(bagKey) || '[]');
 
    this.bagCount = bagItems.reduce((total: number, item: any) => {
      return total + (item.quantity || 1);
    }, 0);
  }
 
  updateWishlistCount(): void {
    const wishlistKey = this.authService.getUserStorageKey('wishlistItems');
    const wishlistItems = JSON.parse(localStorage.getItem(wishlistKey) || '[]');
    this.wishlistCount = wishlistItems.length;
  }
 
  goToHome(): void {
    localStorage.removeItem('selectedCategory');
    localStorage.removeItem('searchQuery');
    localStorage.removeItem('priceFilter');
    window.dispatchEvent(new Event('searchUpdated'));
    this.router.navigate(['/home']);
  }
 
  goToAllProducts(): void {
    localStorage.removeItem('selectedCategory');
    localStorage.removeItem('searchQuery');
    localStorage.removeItem('priceFilter');
    window.dispatchEvent(new Event('searchUpdated'));
    this.router.navigate(['/products']);
  }
 
  goToCategory(category: string): void {
    localStorage.setItem('selectedCategory', category);
    localStorage.removeItem('searchQuery');
    localStorage.removeItem('priceFilter');
    window.dispatchEvent(new Event('searchUpdated'));
    this.router.navigate(['/products']);
  }
 
  onSearchChange(): void {
    const value = this.searchText.trim().toLowerCase();
 
    if (!value) {
      this.suggestions = [];
      this.showSuggestions = false;
      return;
    }
 
    this.suggestions = this.allProducts
      .filter(product =>
        product.name.toLowerCase().includes(value) ||
        product.category.toLowerCase().includes(value)
      )
      .slice(0, 6);
 
    this.showSuggestions = this.suggestions.length > 0;
  }
 
  searchProducts(): void {
    const value = this.searchText.trim();
 
    if (!value) {
      return;
    }
 
    localStorage.setItem('searchQuery', value);
    localStorage.removeItem('selectedCategory');
    window.dispatchEvent(new Event('searchUpdated'));
    this.showSuggestions = false;
 
    this.router.navigate(['/products']);
  }
 
  selectSuggestion(item: ProductItem): void {
    this.searchText = item.name;
    localStorage.setItem('searchQuery', item.name);
    localStorage.removeItem('selectedCategory');
    window.dispatchEvent(new Event('searchUpdated'));
    this.showSuggestions = false;
 
    this.router.navigate(['/products']);
  }
 
  clearSuggestions(): void {
    setTimeout(() => {
      this.showSuggestions = false;
    }, 150);
  }
 
  @HostListener('document:click')
  closeSuggestions(): void {
    this.showSuggestions = false;
  }
 
  stopClosing(event: Event): void {
    event.stopPropagation();
  }
}
