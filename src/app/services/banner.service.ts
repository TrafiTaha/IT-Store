import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Banner } from '../models/banner';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class BannerService {
  private endpoint = 'banner';

  constructor(private apiService: ApiService) { }

  // Get the banner data
  getBanner(): Observable<Banner> {
    return this.apiService.get<Banner>(this.endpoint);
  }

  // Update the banner data
  updateBanner(banner: Banner): Observable<Banner> {
    return this.apiService.put<Banner>(this.endpoint, banner);
  }

  // Create a new banner (should only be used if none exists)
  createBanner(banner: Banner): Observable<Banner> {
    return this.apiService.post<Banner>(this.endpoint, banner);
  }
}
