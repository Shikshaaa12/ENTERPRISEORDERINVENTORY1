import { Injectable } from '@angular/core';
 
export interface ProductItem {
  id: number;
  name: string;
  imageUrl: string;
  price: number;
  sizes?: string[];
  category: string;
 
  bargainEnabled?: boolean;
  minBargainPrice?: number;
}
 
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private storageKey = 'eom_products';
 
  private defaultProducts: ProductItem[] = [
    {
      id: 1,
      name: 'Men Hoodie',
      imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
      price: 1999,
      sizes: ['S', 'M', 'L'],
      category: 'men',
      bargainEnabled: true,
      minBargainPrice: 1700
    },
    {
      id: 2,
      name: 'Men Sneakers',
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      price: 2499,
      sizes: ['S', 'M', 'L'],
      category: 'men',
      bargainEnabled: true,
      minBargainPrice: 2100
    },
    {
      id: 3,
      name: 'Women Dress',
      imageUrl: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800',
      price: 2999,
      sizes: ['S', 'M', 'L'],
      category: 'women',
      bargainEnabled: true,
      minBargainPrice: 2500
    },
    {
      id: 4,
      name: 'Women Heels',
      imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800',
      price: 2199,
      sizes: ['1', '2', '3', '4', '5', '6', '7', '8'],
      category: 'women',
      bargainEnabled: true,
      minBargainPrice: 1900
    },
    {
      id: 5,
      name: 'Kids T-Shirt',
      imageUrl: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800',
      price: 999,
      sizes: ['0-1', '2-4', '5-7', '8-11'],
      category: 'kids',
      bargainEnabled: true,
      minBargainPrice: 850
    },
    {
      id: 6,
      name: 'Face Serum',
      imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800',
      price: 799,
      category: 'beauty',
      bargainEnabled: true,
      minBargainPrice: 650
    },
    {
      id: 7,
      name: 'Wireless Headphones',
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      price: 3499,
      category: 'electronics',
      bargainEnabled: true,
      minBargainPrice: 3000
    }
  ];
 
  constructor() {
    const savedProducts = localStorage.getItem(this.storageKey);
    if (!savedProducts) {
      localStorage.setItem(this.storageKey, JSON.stringify(this.defaultProducts));
    }
  }
 
  getProducts(): ProductItem[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }
 
  saveProducts(products: ProductItem[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(products));
  }
 
  addProduct(product: ProductItem): void {
    const products = this.getProducts();
    products.push(product);
    this.saveProducts(products);
  }
 
  deleteProduct(id: number): void {
    const products = this.getProducts().filter(product => product.id !== id);
    this.saveProducts(products);
  }
 
  updateProduct(updatedProduct: ProductItem): void {
    const products = this.getProducts().map(product =>
      product.id === updatedProduct.id ? updatedProduct : product
    );
    this.saveProducts(products);
  }
  getProductById(id: number): ProductItem | undefined {
  return this.getProducts().find(product => product.id === id);
}
 
}
 