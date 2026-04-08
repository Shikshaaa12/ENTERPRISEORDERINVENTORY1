import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar';
import { ProductService } from '../../services/product.service';
import { ToastService } from '../../services/toast.service';
import { AuthService } from '../../services/auth.service';
 
@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.scss']
})
export class ProductDetailsComponent implements OnInit {
  product: any = null;
 
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private toast: ToastService,
    private authService: AuthService
  ) {}
 
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const foundProduct = this.productService.getProductById(id);
 
    if (!foundProduct) {
      this.router.navigate(['/products']);
      return;
    }
 
    this.product = {
      ...foundProduct,
      selectedSize: '',
      bargainInput: '',
      bargainMessage: '',
      bargainMessageType: '',
      bargainAppliedPrice: null,
      counterOfferPrice: null
    };
  }
 
  goBack(): void {
    this.router.navigate(['/products']);
  }
 
  selectSize(size: string): void {
    this.product.selectedSize = size;
  }
 
  getMinimumOffer(): number {
    return Math.floor((this.product.price || 0) * 0.7);
  }
 
  getFairOffer(): number {
    return Math.floor((this.product.price || 0) * 0.8);
  }
 
  getGoodOffer(): number {
    return Math.floor((this.product.price || 0) * 0.88);
  }
 
  getBestOffer(): number {
    return Math.floor((this.product.price || 0) * 0.95);
  }
 
  setQuickOffer(value: number): void {
    this.product.bargainInput = value.toString();
  }
 
  applyBargain(): void {
    const offer = Number(this.product.bargainInput);
    const actualPrice = Number(this.product.price || 0);
    const minAllowed = this.getMinimumOffer();
    const fairOffer = this.getFairOffer();
    const goodOffer = this.getGoodOffer();
    const bestOffer = this.getBestOffer();
 
    this.product.bargainMessage = '';
    this.product.bargainMessageType = '';
    this.product.bargainAppliedPrice = null;
    this.product.counterOfferPrice = null;
 
    if (!offer || offer <= 0) {
      this.product.bargainMessage = 'Please enter a valid offer amount.';
      this.product.bargainMessageType = 'error';
      return;
    }
 
    if (offer > actualPrice) {
      this.product.bargainMessage = `Offer cannot be more than ₹${actualPrice}.`;
      this.product.bargainMessageType = 'error';
      return;
    }
 
    if (offer < minAllowed) {
      this.product.bargainMessage = `Offer too low. Minimum possible offer is around ₹${minAllowed}.`;
      this.product.bargainMessageType = 'error';
      return;
    }
 
    if (offer >= bestOffer) {
      this.product.bargainAppliedPrice = offer;
      this.product.bargainMessage = `Great deal! Your offer of ₹${offer} is accepted.`;
      this.product.bargainMessageType = 'success';
      return;
    }
 
    if (offer >= goodOffer) {
      this.product.bargainAppliedPrice = offer;
      this.product.bargainMessage = `Nice offer. ₹${offer} has been accepted.`;
      this.product.bargainMessageType = 'success';
      return;
    }
 
    if (offer >= fairOffer) {
      const counter = Math.floor((offer + actualPrice * 0.92) / 2);
      this.product.counterOfferPrice = counter;
      this.product.bargainAppliedPrice = counter;
      this.product.bargainMessage = `Seller responded with a counter offer of ₹${counter}.`;
      this.product.bargainMessageType = 'info';
      return;
    }
 
    const counter = Math.floor((minAllowed + actualPrice * 0.88) / 2);
    this.product.counterOfferPrice = counter;
    this.product.bargainAppliedPrice = counter;
    this.product.bargainMessage = `Your offer is low. Best available counter offer is ₹${counter}.`;
    this.product.bargainMessageType = 'info';
  }
 
  acceptCounterOffer(): void {
    if (this.product.counterOfferPrice) {
      this.product.bargainAppliedPrice = this.product.counterOfferPrice;
      this.product.bargainMessage = `Counter offer accepted at ₹${this.product.counterOfferPrice}.`;
      this.product.bargainMessageType = 'success';
    }
  }
 
  resetBargain(): void {
    this.product.bargainInput = '';
    this.product.bargainMessage = '';
    this.product.bargainMessageType = '';
    this.product.bargainAppliedPrice = null;
    this.product.counterOfferPrice = null;
  }
 
  addToWishlist(): void {
    const wishlistKey = this.authService.getUserStorageKey('wishlistItems');
    const existingWishlist = JSON.parse(localStorage.getItem(wishlistKey) || '[]');
 
    const alreadyExists = existingWishlist.some((item: any) => item.id === this.product.id);
 
    if (alreadyExists) {
      this.toast.info('Item already in wishlist');
      return;
    }
 
    existingWishlist.push({
      ...this.product,
      finalPrice: this.product.bargainAppliedPrice || this.product.price
    });
 
    localStorage.setItem(wishlistKey, JSON.stringify(existingWishlist));
    window.dispatchEvent(new Event('wishlistUpdated'));
    this.toast.success('Added to wishlist');
  }
 
  addToBag(): void {
    if (this.product.sizes?.length && !this.product.selectedSize) {
      this.toast.info('Please select a size first');
      return;
    }
 
    const bagKey = this.authService.getUserStorageKey('bagItems');
    const existingBag = JSON.parse(localStorage.getItem(bagKey) || '[]');
 
    const finalPrice = this.product.bargainAppliedPrice || this.product.price;
 
    const existingIndex = existingBag.findIndex(
      (item: any) =>
        item.id === this.product.id &&
        (item.selectedSize || '') === (this.product.selectedSize || '')
    );
 
    if (existingIndex > -1) {
      existingBag[existingIndex].quantity =
        (existingBag[existingIndex].quantity || 1) + 1;
      existingBag[existingIndex].price = finalPrice;
      existingBag[existingIndex].finalPrice = finalPrice;
    } else {
      existingBag.push({
        ...this.product,
        quantity: 1,
        selectedSize: this.product.selectedSize || '',
        price: finalPrice,
        finalPrice: finalPrice
      });
    }
 
    localStorage.setItem(bagKey, JSON.stringify(existingBag));
    window.dispatchEvent(new Event('bagUpdated'));
 
    this.toast.success(
      this.product.bargainAppliedPrice
        ? `Added to bag at ₹${finalPrice}`
        : 'Added to bag'
    );
  }
}
 