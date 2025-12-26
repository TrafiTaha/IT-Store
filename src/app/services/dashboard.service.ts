import { Injectable } from '@angular/core';
import { Observable, of, catchError, map } from 'rxjs';
import { ApiService } from './api.service';
import { User } from '../models/user';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface DashboardStats {
  userCount: number;
  productCount: number;
  orderCount: number;
  revenue: number;
  recentUsers?: User[];
  salesData?: {
    labels: string[];
    data: number[];
  };
  userDistribution?: {
    adminCount: number;
    regularUserCount: number;
  };
  categoryDistribution?: {
    labels: string[];
    data: number[];
  };
}

export interface Service {
  _id?: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private endpoint = 'dashboard';
  private apiUrl = environment.apiUrl;

  constructor(
    private apiService: ApiService,
    private http: HttpClient
  ) { }

  getStats(): Observable<DashboardStats> {
    console.log('Fetching dashboard stats from:', `${this.apiUrl}/${this.endpoint}/stats`);

    return this.http.get<{success: boolean, data: DashboardStats}>(`${this.apiUrl}/${this.endpoint}/stats`)
      .pipe(
        map(response => {
          console.log('Dashboard stats response:', response);
          return response.data;
        }),
        catchError(error => {
          console.error('Error fetching dashboard stats:', error);
          // Return fallback data in case of error
          return of(this.getFallbackStats());
        })
      );
  }

  getUsersCount(): Observable<number> {
    return this.http.get<{success: boolean, count: number}>(`${this.apiUrl}/auth/users/count`)
      .pipe(
        map(response => response.count),
        catchError(error => {
          console.error('Error fetching users count:', error);
          return of(3); // Fallback count
        })
      );
  }

  getServicesCount(): Observable<number> {
    return this.http.get<{success: boolean, count: number}>(`${this.apiUrl}/services/count`)
      .pipe(
        map(response => response.count),
        catchError(error => {
          console.error('Error fetching services count:', error);
          return of(5); // Fallback count
        })
      );
  }

  getRecentUsers(limit: number = 5): Observable<User[]> {
    return this.http.get<{success: boolean, data: User[]}>(`${this.apiUrl}/auth/users?limit=${limit}`)
      .pipe(
        map(response => response.data),
        catchError(error => {
          console.error('Error fetching recent users:', error);
          return of([]);
        })
      );
  }

  getRecentServices(limit: number = 5): Observable<Service[]> {
    return this.http.get<{success: boolean, data: Service[]}>(`${this.apiUrl}/services?limit=${limit}`)
      .pipe(
        map(response => response.data),
        catchError(error => {
          console.error('Error fetching recent services:', error);
          return of([]);
        })
      );
  }

  getSalesData(period: 'week' | 'month' | 'year'): Observable<{labels: string[], data: number[]}> {
    return this.http.get<{success: boolean, data: {labels: string[], data: number[]}}>(`${this.apiUrl}/dashboard/sales?period=${period}`)
      .pipe(
        map(response => response.data),
        catchError(error => {
          console.error(`Error fetching ${period} sales data:`, error);
          return of(this.getFallbackSalesData(period));
        })
      );
  }

  getUserDistribution(): Observable<{adminCount: number, regularUserCount: number}> {
    return this.http.get<{success: boolean, data: {adminCount: number, regularUserCount: number}}>(`${this.apiUrl}/dashboard/user-distribution`)
      .pipe(
        map(response => response.data),
        catchError(error => {
          console.error('Error fetching user distribution:', error);
          return of({ adminCount: 1, regularUserCount: 2 });
        })
      );
  }

  // Fallback data in case the API is not available
  private getFallbackStats(): DashboardStats {
    return {
      userCount: 3,
      productCount: 8,
      orderCount: 12,
      revenue: 24568,
      userDistribution: {
        adminCount: 1,
        regularUserCount: 2
      },
      salesData: this.getFallbackSalesData('week'),
      categoryDistribution: {
        labels: ['Laptops', 'Monitors', 'Accessories', 'Networking', 'Storage'],
        data: [35, 28, 22, 15, 12]
      }
    };
  }

  private getFallbackSalesData(period: 'week' | 'month' | 'year'): {labels: string[], data: number[]} {
    if (period === 'week') {
      return {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        data: [1200, 1900, 1500, 2100, 1800, 2500, 2200]
      };
    } else if (period === 'month') {
      return {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        data: [7500, 9200, 8700, 10500]
      };
    } else {
      return {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        data: [22000, 24500, 28000, 26500, 30000, 29000, 32000, 31500, 34000, 36500, 38000, 42000]
      };
    }
  }
}
