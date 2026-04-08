import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
 
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent, TranslatePipe],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  currentHero = 0;
  slideInterval: any;
 
  heroImages = [
    'images/AS1.jpg',
    'images/elect2.jpg',
    'images/eth.jpg',
    'images/PR3.jpg',
    'images/men.jpg',
    'images/hero3.jpg'
  ];
 
  categories = [
    {
      key: 'electronics',
      image: 'images/elect.jpg',
      offerKey: 'electronicsOffer',
      route: 'electronics'
    },
    {
      key: 'fashion',
      image: 'images/f.jpg',
      offerKey: 'fashionOffer',
      route: 'women'
    },
    {
      key: 'beauty',
      image: 'images/pr.jpg',
      offerKey: 'beautyOffer',
      route: 'beauty'
    },
    {
      key: 'men',
      image: 'images/m.jpg',
      offerKey: 'menOffer',
      route: 'men'
    },
    {
      key: 'women',
      image: 'images/w.jpg',
      offerKey: 'womenOffer',
      route: 'women'
    },
    {
      key: 'kids',
      image: 'images/k.jpg',
      offerKey: 'kidsOffer',
      route: 'kids'
    },
    {
      key: 'skinHair',
      image: 'images/ski.jpg',
      offerKey: 'skinHairOffer',
      route: 'beauty'
    }
  ];
 
  constructor(private router: Router) {}
 
  ngOnInit(): void {
    this.slideInterval = setInterval(() => {
      this.currentHero = (this.currentHero + 1) % this.heroImages.length;
    }, 3000);
  }
 
  goToSlide(index: number): void {
    this.currentHero = index;
  }
 
  goToCategory(category: string): void {
    localStorage.setItem('selectedCategory', category);
    localStorage.removeItem('searchQuery');
    localStorage.removeItem('priceFilter');
    window.dispatchEvent(new Event('searchUpdated'));
    this.router.navigate(['/products']);
  }
 
  ngOnDestroy(): void {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }
}
 