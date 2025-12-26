import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-signup',
  template: `<div class="signup-page">
  <div class="shape shape-1"></div>
  <div class="shape shape-2"></div>
  <div class="shape shape-3"></div>
  <div class="shape shape-4"></div>
  <div class="signup-container">
    <div class="signup-card">
      <div class="signup-header">
        <h2 class="signup-title">Create Account</h2>
        <p class="signup-subtitle">Join us and start your journey</p>
      </div>

      <form [formGroup]="signupForm" (ngSubmit)="onSubmit()" class="signup-form">
        <div class="form-group">
          <label for="name">Full Name</label>
          <div class="input-with-icon">
            <i class="fas fa-user"></i>
            <input
              type="text"
              id="name"
              formControlName="name"
              placeholder="Enter your full name"
              [ngClass]="{ 'is-invalid': submitted && f['name'].errors }"
            >
          </div>
          <div *ngIf="submitted && f['name'].errors" class="error-message">
            <div *ngIf="f['name'].errors?.['required']">Name is required</div>
          </div>
        </div>

        <div class="form-group">
          <label for="email">Email Address</label>
          <div class="input-with-icon">
            <i class="fas fa-envelope"></i>
            <input
              type="email"
              id="email"
              formControlName="email"
              placeholder="Enter your email"
              [ngClass]="{ 'is-invalid': submitted && f['email'].errors }"
            >
          </div>
          <div *ngIf="submitted && f['email'].errors" class="error-message">
            <div *ngIf="f['email'].errors?.['required']">Email is required</div>
            <div *ngIf="f['email'].errors?.['email']">Please enter a valid email address</div>
          </div>
        </div>

        <div class="form-group">
          <label for="phone">Phone Number</label>
          <div class="input-with-icon">
            <i class="fas fa-phone"></i>
            <input
              type="text"
              id="phone"
              formControlName="phone"
              placeholder="Enter your phone number"
              [ngClass]="{ 'is-invalid': submitted && f['phone'].errors }"
            >
          </div>
          <div *ngIf="submitted && f['phone'].errors" class="error-message">
            <div *ngIf="f['phone'].errors?.['pattern']">Please enter a valid phone number</div>
          </div>
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <div class="input-with-icon">
            <i class="fas fa-lock"></i>
            <input
              type="password"
              id="password"
              formControlName="password"
              placeholder="Create a password"
              [ngClass]="{ 'is-invalid': submitted && f['password'].errors }"
            >
          </div>
          <div *ngIf="submitted && f['password'].errors" class="error-message">
            <div *ngIf="f['password'].errors?.['required']">Password is required</div>
            <div *ngIf="f['password'].errors?.['minlength']">Password must be at least 6 characters</div>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn-signup" [disabled]="loading">
            <span *ngIf="loading" class="spinner"></span>
            <span *ngIf="!loading">Create Account</span>
          </button>
        </div>

        <div *ngIf="error" class="alert-error">
          <i class="fas fa-exclamation-circle"></i>
          <span>{{error}}</span>
        </div>

        <div *ngIf="successMessage" class="alert-success">
          <i class="fas fa-check-circle"></i>
          <span>{{successMessage}}</span>
        </div>
      </form>

      <div class="signup-divider">
        <span>or sign up with</span>
      </div>

      <div class="social-signup">
        <button type="button" class="btn-social google" (click)="signupWithGoogle()" [disabled]="loading">
          <i class="fab fa-google"></i>
          <span>Google</span>
        </button>
        <button type="button" class="btn-social facebook" (click)="signupWithFacebook()" [disabled]="loading">
          <i class="fab fa-facebook-f"></i>
          <span>Facebook</span>
        </button>
      </div>

      <div class="signup-footer">
        <p>Already have an account? <a routerLink="/login" class="login-link">Sign in</a></p>
      </div>
    </div>
  </div>
</div>`,
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  signupForm: FormGroup = this.formBuilder.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.pattern(/^\+?[0-9\s\-\(\)]+$/)],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });
  loading = false;
  submitted = false;
  error = '';
  successMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    // Form is already initialized in the property declaration
  }

  // Convenience getter for easy access to form fields
  get f(): { [key: string]: AbstractControl } {
    return this.signupForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    // Stop here if form is invalid
    if (this.signupForm.invalid) {
      return;
    }

    this.loading = true;

    // Create user object with only the fields expected by the backend
    const userData = {
      name: this.f['name'].value,
      email: this.f['email'].value,
      password: this.f['password'].value
      // Note: role is not included as the backend will set the default role
    };

    console.log('Sending registration data:', userData);

    this.authService.register(userData)
    .subscribe({
      next: (response) => {
        console.log('Registration successful:', response);

        // Clear any previous errors
        this.error = '';

        // Show success message
        this.successMessage = `Welcome ${userData.name}! Your account has been created successfully.`;

        // Set loading to false
        this.loading = false;

        // Wait 1.5 seconds before redirecting to home page
        setTimeout(() => {
          this.router.navigate(['/home']);
        }, 1500);
      },
      error: error => {
        console.error('Registration error:', error);
        this.error = error.error?.error || 'Registration failed. Please try again.';
        this.successMessage = '';
        this.loading = false;
      }
    });
  }

  /**
   * Handle Google authentication
   * Redirects to Google OAuth login page
   */
  signupWithGoogle() {
    this.loading = true;
    this.error = '';

    try {
      // Redirect to Google authentication
      this.authService.googleAuth();
    } catch (error) {
      console.error('Google authentication error:', error);
      this.loading = false;
      this.error = 'Google authentication failed. Please try another method or contact the administrator.';
    }
  }

  /**
   * Handle Facebook authentication
   * Redirects to Facebook OAuth login page
   */
  signupWithFacebook() {
    this.loading = true;
    this.error = '';

    try {
      // Redirect to Facebook authentication
      this.authService.facebookAuth();
    } catch (error) {
      console.error('Facebook authentication error:', error);
      this.loading = false;
      this.error = 'Facebook authentication failed. Please try another method or contact the administrator.';
    }
  }
}
