import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Service } from '../models/service';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class ServiceListService {
  private endpoint = 'services';

  constructor(private apiService: ApiService) { }

  // Get all services
  getServices(): Observable<Service[]> {
    return this.apiService.get<Service[]>(this.endpoint);
  }

  // Get a specific service by ID
  getService(id: string): Observable<Service> {
    return this.apiService.getById<Service>(this.endpoint, id);
  }

  // Create a new service
  createService(service: Service): Observable<Service> {
    return this.apiService.post<Service>(this.endpoint, service);
  }

  // Update a service
  updateService(id: string, service: Service): Observable<Service> {
    return this.apiService.putById<Service>(this.endpoint, id, service);
  }

  // Delete a service
  deleteService(id: string): Observable<any> {
    return this.apiService.delete<any>(this.endpoint, id);
  }
}
