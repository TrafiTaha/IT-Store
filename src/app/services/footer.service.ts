import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Footer } from '../models/footer';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class FooterService {
  private endpoint = 'footer';

  constructor(private apiService: ApiService) { }

  // Get the footer data
  getFooter(): Observable<Footer> {
    return this.apiService.get<Footer>(this.endpoint);
  }

  // Update the footer data (admin only)
  updateFooter(footer: Footer): Observable<Footer> {
    return this.apiService.put<Footer>(this.endpoint, footer);
  }

  // Create new footer data (should only be used if none exists)
  createFooter(footer: Footer): Observable<Footer> {
    return this.apiService.post<Footer>(this.endpoint, footer);
  }
}
