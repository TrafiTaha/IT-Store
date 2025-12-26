import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from './product.service';
import { Service } from './dashboard.service';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  type: 'product' | 'service';
  originalItem: Product | Service;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  private cartTotalSubject = new BehaviorSubject<number>(0);

  constructor() {
    // Load cart from localStorage on service initialization
    this.loadCart();
  }

  // Get cart items as observable
  getCartItems(): Observable<CartItem[]> {
    return this.cartItemsSubject.asObservable();
  }

  // Get cart total as observable
  getCartTotal(): Observable<number> {
    return this.cartTotalSubject.asObservable();
  }

  // Get cart item count
  getCartItemCount(): number {
    return this.cartItems.reduce((count, item) => count + item.quantity, 0);
  }

  // Add product to cart
  addProductToCart(product: Product): void {
    if (!product._id) {
      console.error('Cannot add product to cart: Missing product ID');
      return;
    }

    const existingItem = this.cartItems.find(
      item => item.id === product._id && item.type === 'product'
    );

    if (existingItem) {
      // Increment quantity if item already exists
      existingItem.quantity += 1;
    } else {
      // Add new item to cart
      const price = product.discountPrice || product.price;
      this.cartItems.push({
        id: product._id,
        name: product.name,
        price: price,
        quantity: 1,
        image: product.image,
        type: 'product',
        originalItem: product
      });
    }

    this.updateCart();
  }

  // Add service to cart
  addServiceToCart(service: Service): void {
    if (!service._id) {
      console.error('Cannot add service to cart: Missing service ID');
      return;
    }

    const existingItem = this.cartItems.find(
      item => item.id === service._id && item.type === 'service'
    );

    if (existingItem) {
      // Increment quantity if item already exists
      existingItem.quantity += 1;
    } else {
      // Add new item to cart
      this.cartItems.push({
        id: service._id,
        name: service.title,
        price: 0, // Services might not have a price in your model, you may need to add it
        quantity: 1,
        image: '', // Services might not have an image in your model
        type: 'service',
        originalItem: service
      });
    }

    this.updateCart();
  }

  // Update item quantity
  updateItemQuantity(itemId: string, type: 'product' | 'service', quantity: number): void {
    const item = this.cartItems.find(item => item.id === itemId && item.type === type);
    
    if (item) {
      if (quantity <= 0) {
        // Remove item if quantity is 0 or negative
        this.removeItem(itemId, type);
      } else {
        item.quantity = quantity;
        this.updateCart();
      }
    }
  }

  // Remove item from cart
  removeItem(itemId: string, type: 'product' | 'service'): void {
    this.cartItems = this.cartItems.filter(item => !(item.id === itemId && item.type === type));
    this.updateCart();
  }

  // Clear cart
  clearCart(): void {
    this.cartItems = [];
    this.updateCart();
  }

  // Calculate cart total
  calculateTotal(): number {
    return this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  // Update cart in localStorage and notify subscribers
  private updateCart(): void {
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
    
    // Update subjects
    this.cartItemsSubject.next([...this.cartItems]);
    this.cartTotalSubject.next(this.calculateTotal());
  }

  // Load cart from localStorage
  private loadCart(): void {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        this.cartItems = JSON.parse(savedCart);
        this.cartItemsSubject.next([...this.cartItems]);
        this.cartTotalSubject.next(this.calculateTotal());
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        this.cartItems = [];
        this.updateCart();
      }
    }
  }
}
