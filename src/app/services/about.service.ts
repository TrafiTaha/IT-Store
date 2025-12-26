import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { About } from '../models/about';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class AboutService {
  private endpoint = 'about';

  constructor(private apiService: ApiService) { }

  // Get the about data
  getAbout(): Observable<About> {
    return this.apiService.get<About>(this.endpoint);
  }

  // Update the about data
  updateAbout(about: About): Observable<About> {
    return this.apiService.put<About>(this.endpoint, about);
  }

  // Create new about data (should only be used if none exists)
  createAbout(about: About): Observable<About> {
    return this.apiService.post<About>(this.endpoint, about);
  }
}
