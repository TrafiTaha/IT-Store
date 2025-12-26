import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Testimonial } from '../models/testimonial';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class TestimonialService {
  private endpoint = 'testimonials';

  constructor(private apiService: ApiService) { }

  // Get all testimonials
  getTestimonials(): Observable<Testimonial[]> {
    return this.apiService.get<Testimonial[]>(this.endpoint);
  }

  // Get a specific testimonial by ID
  getTestimonial(id: string): Observable<Testimonial> {
    return this.apiService.getById<Testimonial>(this.endpoint, id);
  }

  // Create a new testimonial
  createTestimonial(testimonial: Testimonial): Observable<Testimonial> {
    return this.apiService.post<Testimonial>(this.endpoint, testimonial);
  }

  // Update a testimonial
  updateTestimonial(id: string, testimonial: Testimonial): Observable<Testimonial> {
    return this.apiService.putById<Testimonial>(this.endpoint, id, testimonial);
  }

  // Delete a testimonial
  deleteTestimonial(id: string): Observable<any> {
    return this.apiService.delete<any>(this.endpoint, id);
  }
}
