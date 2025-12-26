import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class InitialRouteGuard implements CanActivate {
  
  constructor(private authService: AuthService, private router: Router) {}
  
  canActivate(): boolean {
    // Check if user is already authenticated
    if (this.authService.isAuthenticated()) {
      // User is logged in, redirect based on role
      if (this.authService.isAdmin()) {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/home']);
      }
      return false; // Prevent access to the current route since we're redirecting
    } else {
      // User is not logged in, redirect to login
      this.router.navigate(['/login']);
      return false; // Prevent access to the current route since we're redirecting
    }
  }
}
