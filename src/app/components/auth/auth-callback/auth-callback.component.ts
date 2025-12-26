import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-auth-callback',
  template: `
    <div class="auth-callback-container">
      <div class="auth-callback-card">
        <div *ngIf="loading" class="auth-callback-loading">
          <div class="spinner"></div>
          <p>Completing authentication, please wait...</p>
        </div>
        <div *ngIf="error" class="auth-callback-error">
          <i class="fas fa-exclamation-circle"></i>
          <p>{{ error }}</p>
          <button (click)="navigateToLogin()" class="btn-retry">Try Again</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-callback-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background-color: var(--techguru-black-2);
    }
    
    .auth-callback-card {
      background-color: var(--techguru-black);
      border-radius: 10px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
      padding: 30px;
      width: 100%;
      max-width: 400px;
      text-align: center;
    }
    
    .auth-callback-loading, .auth-callback-error {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: var(--techguru-white);
    }
    
    .spinner {
      width: 40px;
      height: 40px;
      border: 4px solid rgba(255, 255, 255, 0.1);
      border-radius: 50%;
      border-top-color: var(--techguru-base);
      animation: spin 1s ease-in-out infinite;
      margin-bottom: 20px;
    }
    
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    
    .fas {
      font-size: 40px;
      color: #ff4906;
      margin-bottom: 20px;
    }
    
    p {
      margin-bottom: 20px;
      font-size: 16px;
    }
    
    .btn-retry {
      background-color: var(--techguru-base);
      color: var(--techguru-white);
      border: none;
      border-radius: 5px;
      padding: 10px 20px;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .btn-retry:hover {
      background-color: #ff6a33;
      transform: translateY(-2px);
    }
  `]
})
export class AuthCallbackComponent implements OnInit {
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    // Get token and redirectPath from URL query parameters
    this.route.queryParams.subscribe(params => {
      const token = params['token'];
      const redirectPath = params['redirectPath'] || '/home';

      if (token) {
        // Store token in localStorage
        localStorage.setItem('token', token);
        
        // Get user info
        this.authService.getMe().subscribe({
          next: (response) => {
            // Store user info
            localStorage.setItem('currentUser', JSON.stringify(response.data));
            localStorage.setItem('redirectPath', redirectPath);
            
            // Update current user in auth service
            this.authService.updateCurrentUser(response.data);
            
            // Navigate to redirect path
            this.router.navigate([redirectPath]);
          },
          error: (error) => {
            console.error('Error getting user info:', error);
            this.loading = false;
            this.error = 'Authentication failed. Please try again.';
          }
        });
      } else {
        this.loading = false;
        this.error = 'No authentication token received. Please try again.';
      }
    });
  }

  navigateToLogin(): void {
    this.router.navigate(['/login']);
  }
}
