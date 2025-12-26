import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, forkJoin } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { ApiService } from './api.service';
import { ProductService } from './product.service';
import { environment } from '../../environments/environment';

export interface SearchResult {
  id: string;
  title: string;
  content: string;
  type: 'page' | 'product' | 'service';
  path: string;
  image?: string;
  price?: number;
  category?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private apiUrl = environment.apiUrl;

  // Define the pages that can be searched
  private searchablePages = [
    { path: '/home', title: 'Home', content: 'Welcome to our IT services company' },
    { path: '/about', title: 'About Us', content: 'Learn about our company history and mission' },
    { path: '/services', title: 'Services', content: 'Web development, app development, cloud solutions, cybersecurity' },
    { path: '/portfolio', title: 'Portfolio', content: 'Our past projects and case studies' },
    { path: '/contact', title: 'Contact', content: 'Get in touch with our team' },
    { path: '/testimonial', title: 'Testimonials', content: 'What our clients say about us' }
  ];

  constructor(
    private http: HttpClient,
    private apiService: ApiService,
    private productService: ProductService
  ) { }

  /**
   * Search across pages, products, and services
   * @param query Search query string
   * @returns Observable of search results
   */
  search(query: string): Observable<SearchResult[]> {
    if (!query || query.trim() === '') {
      return of([]);
    }

    // Normalize the query
    const normalizedQuery = query.toLowerCase().trim();

    // Search in static pages
    const pageResults = this.searchPages(normalizedQuery);

    // Search in products from MongoDB
    const productResults = this.searchProducts(normalizedQuery);

    // Search in services from MongoDB
    const serviceResults = this.searchServices(normalizedQuery);

    // Combine all search results
    return forkJoin([
      of(pageResults),
      productResults,
      serviceResults
    ]).pipe(
      map(([pages, products, services]) => {
        return [...pages, ...products, ...services];
      })
    );
  }

  /**
   * Search in static pages
   * @param query Normalized search query
   * @returns Array of page search results
   */
  private searchPages(query: string): SearchResult[] {
    return this.searchablePages
      .filter(page =>
        page.title.toLowerCase().includes(query) ||
        page.content.toLowerCase().includes(query)
      )
      .map(page => ({
        id: page.path,
        title: page.title,
        content: page.content,
        type: 'page' as const,
        path: page.path
      }));
  }

  /**
   * Search in products from MongoDB
   * @param query Normalized search query
   * @returns Observable of product search results
   */
  private searchProducts(query: string): Observable<SearchResult[]> {
    return this.http.get<any>(`${this.apiUrl}/products/search?query=${query}`)
      .pipe(
        map(response => {
          if (response && response.success && response.data) {
            return response.data.map((product: any) => ({
              id: product._id,
              title: product.name,
              content: product.description || `${product.name} - ${product.category}`,
              type: 'product' as const,
              path: `/product/${product._id}`,
              image: product.image,
              price: product.price,
              category: product.category
            }));
          }
          return [];
        }),
        catchError(error => {
          console.error('Error searching products:', error);
          return of([]);
        })
      );
  }

  /**
   * Search in services from MongoDB
   * @param query Normalized search query
   * @returns Observable of service search results
   */
  private searchServices(query: string): Observable<SearchResult[]> {
    return this.http.get<any>(`${this.apiUrl}/services/search?query=${query}`)
      .pipe(
        map(response => {
          if (response && response.success && response.data) {
            return response.data.map((service: any) => ({
              id: service._id,
              title: service.title,
              content: service.description || service.title,
              type: 'service' as const,
              path: `/services?service=${service._id}`,
              image: service.image
            }));
          }
          return [];
        }),
        catchError(error => {
          console.error('Error searching services:', error);
          return of([]);
        })
      );
  }
}
