import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Portfolio } from '../models/portfolio';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private endpoint = 'portfolio';

  constructor(private apiService: ApiService) { }

  // Get all portfolio items
  getPortfolioItems(): Observable<Portfolio[]> {
    return this.apiService.get<Portfolio[]>(this.endpoint);
  }

  // Get a specific portfolio item by ID
  getPortfolioItem(id: string): Observable<Portfolio> {
    return this.apiService.getById<Portfolio>(this.endpoint, id);
  }

  // Create a new portfolio item
  createPortfolioItem(portfolio: Portfolio): Observable<Portfolio> {
    return this.apiService.post<Portfolio>(this.endpoint, portfolio);
  }

  // Update a portfolio item
  updatePortfolioItem(id: string, portfolio: Portfolio): Observable<Portfolio> {
    return this.apiService.putById<Portfolio>(this.endpoint, id, portfolio);
  }

  // Delete a portfolio item
  deletePortfolioItem(id: string): Observable<any> {
    return this.apiService.delete<any>(this.endpoint, id);
  }

  // Get portfolio items by category
  getPortfolioItemsByCategory(category: string): Observable<Portfolio[]> {
    return this.apiService.get<Portfolio[]>(`${this.endpoint}/category/${category}`);
  }
}
