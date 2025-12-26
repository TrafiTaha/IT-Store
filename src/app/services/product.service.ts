import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { environment } from '../../environments/environment';

export interface Product {
  _id?: string;
  id?: number;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  image: string;
  category: string;
  features: string[];
  inStock: boolean;
  rating: number;
  bestseller?: boolean;
  new?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private endpoint = 'products';

  constructor(private apiService: ApiService) { }

  // Get all products
  getAllProducts(): Observable<{ success: boolean, count: number, data: Product[] }> {
    console.log(`Fetching all products from endpoint: ${this.endpoint}`);
    return this.apiService.get<{ success: boolean, count: number, data: Product[] }>(this.endpoint);
  }

  // Get featured products (bestsellers or new)
  getFeaturedProducts(): Observable<{ success: boolean, count: number, data: Product[] }> {
    return this.apiService.get<{ success: boolean, count: number, data: Product[] }>(`${this.endpoint}/featured`);
  }

  // Get a single product by ID
  getProductById(id: string): Observable<{ success: boolean, data: Product }> {
    return this.apiService.get<{ success: boolean, data: Product }>(`${this.endpoint}/${id}`);
  }

  // Get products by category
  getProductsByCategory(category: string): Observable<{ success: boolean, count: number, data: Product[] }> {
    return this.apiService.get<{ success: boolean, count: number, data: Product[] }>(`${this.endpoint}/category/${category}`);
  }

  // Get a single product
  getProduct(id: string): Observable<{ success: boolean, data: Product }> {
    return this.apiService.getById<{ success: boolean, data: Product }>(this.endpoint, id);
  }

  // Create a new product (admin only)
  createProduct(product: Product): Observable<{ success: boolean, data: Product }> {
    return this.apiService.post<{ success: boolean, data: Product }>(this.endpoint, product);
  }

  // Update a product (admin only)
  updateProduct(id: string, product: Partial<Product>): Observable<{ success: boolean, data: Product }> {
    return this.apiService.putById<{ success: boolean, data: Product }>(this.endpoint, id, product);
  }

  // Delete a product (admin only)
  deleteProduct(id: string): Observable<{ success: boolean, data: {} }> {
    return this.apiService.delete<{ success: boolean, data: {} }>(this.endpoint, id);
  }
}
