import { Component, AfterViewInit, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from './services/auth.service';

declare var WOW: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit, OnInit {
  title = 'IT';
  currentUrl: string = '';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    // Subscribe to router events to track the current URL
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentUrl = event.url;
    });
  }

  ngOnInit() {
    // Check if user is already authenticated and redirect accordingly
    // This will only run once when the app starts
    if (this.router.url === '/' || this.router.url === '') {
      if (this.authService.isAuthenticated()) {
        if (this.authService.isAdmin()) {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/home']);
        }
      } else {
        this.router.navigate(['/login']);
      }
    }
  }

  ngAfterViewInit() {
    if (typeof WOW !== 'undefined') {
      new WOW().init();
    }
    // AOS initialization will be handled by global script inclusion
  }

  // Method to check if the current route is an admin route
  isAdminRoute(): boolean {
    return this.currentUrl.includes('/admin');
  }

  // Method to check if the current route is an auth route (login/signup)
  isAuthRoute(): boolean {
    return this.currentUrl.includes('/login') || this.currentUrl.includes('/signup') || this.currentUrl.includes('/auth');
  }
}
