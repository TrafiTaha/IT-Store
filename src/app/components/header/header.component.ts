import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user';
import { FormControl } from '@angular/forms';
import { SearchService, SearchResult } from '../../services/search.service';
import { CartService } from '../../services/cart.service';
import { debounceTime, distinctUntilChanged, switchMap, catchError, map } from 'rxjs/operators';
import { Observable, of, Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css', './header-modern.css']
})
export class HeaderComponent implements OnInit, OnDestroy {
  currentUser: User | null = null;
  isLoggedIn = false;
  isAdmin = false;
  searchOpen = false;
  searchQuery = new FormControl('');
  searchResults: SearchResult[] = [];
  isSearching = false;
  isScrolled = false;
  mobileMenuOpen = false;
  cartItemCount$: Observable<number>;

  private authSubscription: Subscription = new Subscription();
  private searchSubscription: Subscription = new Subscription();

  constructor(
    private authService: AuthService,
    private router: Router,
    private searchService: SearchService,
    private cartService: CartService
  ) {
    // Initialize cart item count
    this.cartItemCount$ = this.cartService.getCartItems().pipe(
      map(items => items.reduce((count, item) => count + item.quantity, 0))
    );
  }

  ngOnInit(): void {
    // Subscribe to user authentication state
    this.authSubscription = this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
      this.isLoggedIn = !!user;
      this.isAdmin = this.authService.isAdmin();
    });

    // Add scroll event listener for sticky header
    window.addEventListener('scroll', this.handleScroll.bind(this));

    // Subscribe to search query changes with debounce
    this.searchSubscription = this.searchQuery.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(query => {
        if (!query || query.trim() === '') {
          return of([]);
        }

        this.isSearching = true;
        return this.searchService.search(query).pipe(
          catchError(error => {
            console.error('Search error:', error);
            return of([]);
          })
        );
      })
    ).subscribe(results => {
      this.searchResults = results;
      this.isSearching = false;
    });

    // Check initial scroll position
    this.handleScroll();
  }

  ngOnDestroy(): void {
    // Clean up subscriptions
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }

    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }

    // Remove scroll event listener
    window.removeEventListener('scroll', this.handleScroll.bind(this));
  }

  // Handle scroll event for sticky header
  handleScroll(): void {
    this.isScrolled = window.scrollY > 100;
  }

  // Toggle mobile menu
  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;

    // If opening the mobile menu, add a class to the body to prevent scrolling
    if (this.mobileMenuOpen) {
      document.body.classList.add('mobile-menu-open');
    } else {
      document.body.classList.remove('mobile-menu-open');
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  toggleSearch(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.searchOpen = !this.searchOpen;

    if (this.searchOpen) {
      // Add class to body to prevent scrolling when search is open
      document.body.classList.add('search-active');

      // Focus the search input after a short delay to allow animation
      setTimeout(() => {
        const searchInput = document.querySelector('.search-bar input[type="search"]') as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
        }
      }, 300);
    } else {
      // Remove class from body
      document.body.classList.remove('search-active');
      this.searchQuery.setValue('');
      this.searchResults = [];
    }
  }

  closeSearch(event?: Event): void {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    // Force the search to close
    setTimeout(() => {
      this.searchOpen = false;
      document.body.classList.remove('search-active');
      this.searchQuery.setValue('');
      this.searchResults = [];
    }, 0);
  }

  // No longer needed as we're using the search service

  navigateToResult(path: string): void {
    this.closeSearch();
    this.router.navigate([path]);
  }
}
