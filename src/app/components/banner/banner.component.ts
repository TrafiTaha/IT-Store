import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { Banner } from '../../models/banner';
import { BannerService } from '../../services/banner.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-banner',
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.css']
})
export class BannerComponent implements OnInit {
  banner: Banner = {
    title: 'Welcome to TechGuru',
    subtitle: 'Your IT Solutions Partner',
    description: 'We provide cutting-edge IT services and products for businesses of all sizes.',
    buttonText: 'Get Started',
    buttonLink: '/services',
    backgroundImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop'
  };
  loading = false; // Set to false by default to show the fallback content
  error = false;
  currentRoute: string = '';

  // Banner content for different routes
  routeBanners: { [key: string]: any } = {
    'home': {
      title: 'Welcome to TechGuru',
      subtitle: 'Your IT Solutions Partner',
      description: 'We provide cutting-edge IT services and products for businesses of all sizes.',
      buttonText: 'Get Started',
      buttonLink: '/services'
    },
    'about': {
      title: 'About Us',
      subtitle: 'Learn Our Story',
      description: 'Discover how TechGuru has been transforming businesses through technology since 2010.',
      buttonText: 'Our Services',
      buttonLink: '/services'
    },
    'services': {
      title: 'Our Services',
      subtitle: 'IT Solutions & Products',
      description: 'Explore our comprehensive range of IT services and products designed for your business needs.',
      buttonText: 'Contact Us',
      buttonLink: '/contact'
    },
    'testimonial': {
      title: 'Testimonials',
      subtitle: 'Client Success Stories',
      description: 'See what our clients have to say about our exceptional IT services and solutions.',
      buttonText: 'Get in Touch',
      buttonLink: '/contact'
    },
    'portfolio': {
      title: 'Our Portfolio',
      subtitle: 'Showcasing Our Work',
      description: 'Browse through our successful projects and see how we have helped businesses grow.',
      buttonText: 'Work With Us',
      buttonLink: '/contact'
    },
    'contact': {
      title: 'Contact Us',
      subtitle: 'Get in Touch',
      description: 'Reach out to our team for inquiries, support, or to discuss your IT needs.',
      buttonText: 'Our Services',
      buttonLink: '/services'
    },
    'login': {
      title: 'Login',
      subtitle: 'Access Your Account',
      description: 'Sign in to access your TechGuru account and manage your services.',
      buttonText: 'Sign Up',
      buttonLink: '/signup'
    },
    'signup': {
      title: 'Sign Up',
      subtitle: 'Create an Account',
      description: 'Join TechGuru today and discover our range of IT solutions for your business.',
      buttonText: 'Our Services',
      buttonLink: '/services'
    },
    'cart': {
      title: 'Your Cart',
      subtitle: 'Review Your Items',
      description: 'Review the products and services you have selected before checkout.',
      buttonText: 'Continue Shopping',
      buttonLink: '/services'
    }
  };

  constructor(
    private bannerService: BannerService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // Update banner content based on current route
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.updateBannerForCurrentRoute();
    });

    // Initial update for the first load
    this.updateBannerForCurrentRoute();

    // Load from API (currently disabled)
    // this.loadBanner();
  }

  loadBanner(): void {
    // Skip API call for now since the endpoint doesn't exist
    // Just use the default banner data
    this.loading = false;

    /* Commented out until API endpoint is available
    this.bannerService.getBanner().subscribe({
      next: (data) => {
        if (data) {
          this.banner = data;
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading banner:', err);
        this.loading = false;
        // Don't set error to true so we don't show the error message
      }
    });
    */
  }

  /**
   * Updates the banner content based on the current route
   */
  updateBannerForCurrentRoute(): void {
    // Get the current route path
    let path = this.router.url.split('/')[1] || 'home';
    this.currentRoute = path;

    // If we have specific content for this route, use it
    if (this.routeBanners[path]) {
      // Keep the background image the same
      const backgroundImage = this.banner.backgroundImage;

      // Update the banner content
      this.banner = {
        ...this.routeBanners[path],
        backgroundImage: backgroundImage
      };
    }
  }
}
