import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { User, UserRole } from '../models/user';
import { ApiService } from './api.service';
import { environment } from '../../environments/environment';

// Social auth provider types
export enum SocialAuthProvider {
  GOOGLE = 'google',
  FACEBOOK = 'facebook'
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser = this.currentUserSubject.asObservable();
  private endpoint = 'auth';

  constructor(private apiService: ApiService) {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage(): void {
    const user = localStorage.getItem('currentUser');
    if (user) {
      this.currentUserSubject.next(JSON.parse(user));
    }
  }

  login(email: string, password: string): Observable<any> {
    return this.apiService.post<{ token: string, user: User, redirectPath: string }>(`${this.endpoint}/login`, { email, password })
      .pipe(
        tap(response => {
          if (response && response.token) {
            localStorage.setItem('token', response.token);
            localStorage.setItem('currentUser', JSON.stringify(response.user));
            localStorage.setItem('redirectPath', response.redirectPath || '/home');
            this.currentUserSubject.next(response.user);
          }
        })
      );
  }

  getRedirectPath(): string {
    return localStorage.getItem('redirectPath') || '/home';
  }

  register(user: Partial<User>): Observable<any> {
    // Make sure we're only sending the fields the backend expects
    const userData = {
      name: user.name,
      email: user.email,
      password: user.password
    };

    return this.apiService.post<{ token: string, user: User, redirectPath: string }>(`${this.endpoint}/register`, userData)
      .pipe(
        tap(response => {
          if (response && response.token) {
            // Store auth data in localStorage
            localStorage.setItem('token', response.token);
            localStorage.setItem('currentUser', JSON.stringify(response.user));

            // Store redirect path if provided, otherwise default to home
            const redirectPath = response.redirectPath || '/home';
            localStorage.setItem('redirectPath', redirectPath);

            // Update the current user in the application
            this.currentUserSubject.next(response.user);
          }
        })
      );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('redirectPath');
    this.currentUserSubject.next(null);
  }

  forgotPassword(email: string): Observable<any> {
    return this.apiService.post(`${this.endpoint}/forgot-password`, { email });
  }

  resetPassword(token: string, password: string): Observable<any> {
    return this.apiService.post(`${this.endpoint}/reset-password`, { token, password });
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  isAdmin(): boolean {
    const user = this.currentUserSubject.value;
    return user ? user.role === UserRole.ADMIN : false;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Update the current user in the application
   * @param user The user object to set as current user
   */
  updateCurrentUser(user: User): void {
    this.currentUserSubject.next(user);
  }

  /**
   * Get the current logged in user from the server
   */
  getMe(): Observable<any> {
    return this.apiService.get(`${this.endpoint}/me`);
  }

  /**
   * Initiate Google authentication
   * This redirects to the Google OAuth login page
   */
  googleAuth(): Observable<any> {
    // Directly redirect to Google auth
    window.location.href = `${environment.apiUrl}/${this.endpoint}/google`;
    // Return an observable that never completes since we're redirecting
    return new Observable();
  }

  /**
   * Initiate Facebook authentication
   * This redirects to the Facebook OAuth login page
   */
  facebookAuth(): Observable<any> {
    // Directly redirect to Facebook auth
    window.location.href = `${environment.apiUrl}/${this.endpoint}/facebook`;
    // Return an observable that never completes since we're redirecting
    return new Observable();
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
