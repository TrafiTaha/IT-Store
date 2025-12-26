import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent implements OnInit, AfterViewInit {
  @ViewChild('productTrack') productTrack!: ElementRef;
  @ViewChild('categoryTrack') categoryTrack!: ElementRef;

  selectedCategory: string = '';
  products: Product[] = [];
  featuredProducts: Product[] = [];
  categories: string[] = [];
  loading: boolean = true;
  error: string = '';

  // Slider properties
  currentSlide: number = 0;
  currentCategorySlide: number = 0;
  slidesPerView: number = 4; // Default to 4 products per view

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router
  ) { }

  @HostListener('window:resize')
  onResize() {
    this.updateSlidesPerView();
  }

  ngOnInit(): void {
    // Load fallback data immediately to ensure content is displayed
    this.loadFallbackProducts();

    // Then try to load from API
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = '';

    // Get all products
    this.productService.getAllProducts()
      .pipe(
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (response) => {
          if (response && response.success) {
            this.products = response.data;

            // Get unique categories
            this.categories = [...new Set(this.products.map(product => product.category))];

            // Set default selected category if categories exist
            if (this.categories.length > 0) {
              this.selectedCategory = this.categories[0];
            }

            // Load featured products
            this.loadFeaturedProducts();
          } else {
            this.error = 'Failed to load products';
          }
        },
        error: (err) => {
          console.error('Error loading products:', err);

          // Provide more specific error messages based on the error
          if (err.status === 0) {
            this.error = 'Cannot connect to the server. Please check your internet connection or try again later.';
          } else if (err.status === 404) {
            this.error = 'Product data not found. The server endpoint may have changed.';
          } else if (err.status === 500) {
            this.error = 'Server error. Please try again later.';
          } else {
            this.error = 'Failed to load products. Please try again later.';
          }

          // Always load fallback data when there's an error
          console.log('Loading fallback data due to API error');
          this.loadFallbackProducts();
        }
      });
  }

  loadFeaturedProducts(): void {
    this.productService.getFeaturedProducts()
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.featuredProducts = response.data;
          } else {
            // If API call fails, fallback to filtering from loaded products
            this.featuredProducts = this.products.filter(product => product.bestseller || product.new);
          }
        },
        error: (err) => {
          console.error('Error loading featured products:', err);
          // Fallback to filtering from loaded products
          this.featuredProducts = this.products.filter(product => product.bestseller || product.new);
        }
      });
  }

  getProductsByCategory(category: string): Product[] {
    if (!category || !this.products.length) return [];
    return this.products.filter(product => product.category === category);
  }

  // Add product to cart
  addToCart(product: Product): void {
    if (!product.inStock) {
      alert('Sorry, this product is out of stock.');
      return;
    }

    this.cartService.addProductToCart(product);
    alert(`${product.name} has been added to your cart!`);
  }

  // Navigate to product details page
  viewProductDetails(product: Product): void {
    if (product._id) {
      this.router.navigate(['/product', product._id]);
    } else {
      // For fallback products without real IDs, show an alert
      alert('Product details are not available in demo mode. Please connect to the backend server to view full details.');
    }
  }

  // Fallback data for when the API is not available
  ngAfterViewInit(): void {
    // Initialize slider settings based on screen size
    setTimeout(() => {
      this.updateSlidesPerView();
    }, 0);
  }

  // Update slides per view based on screen width
  updateSlidesPerView(): void {
    const width = window.innerWidth;
    if (width < 768) {
      this.slidesPerView = 1;
    } else if (width < 992) {
      this.slidesPerView = 2;
    } else if (width < 1200) {
      this.slidesPerView = 3;
    } else {
      this.slidesPerView = 4;
    }

    // Reset slides to prevent out-of-bounds issues
    this.currentSlide = 0;
    this.currentCategorySlide = 0;

    // Update CSS for slides
    this.updateSlideStyles();
  }

  // Update CSS custom properties for slides
  updateSlideStyles(): void {
    if (this.productTrack && this.productTrack.nativeElement) {
      const slides = this.productTrack.nativeElement.querySelectorAll('.featured-products__slide');
      slides.forEach((slide: HTMLElement) => {
        slide.style.minWidth = `${100 / this.slidesPerView}%`;
        slide.style.flex = `0 0 ${100 / this.slidesPerView}%`;
      });
    }

    if (this.categoryTrack && this.categoryTrack.nativeElement) {
      const slides = this.categoryTrack.nativeElement.querySelectorAll('.category-products__slide');
      slides.forEach((slide: HTMLElement) => {
        slide.style.minWidth = `${100 / this.slidesPerView}%`;
        slide.style.flex = `0 0 ${100 / this.slidesPerView}%`;
      });
    }
  }

  // Featured products slider navigation
  slidePrev(): void {
    if (this.currentSlide > 0) {
      this.currentSlide--;
    } else {
      // Loop to the end
      this.currentSlide = Math.ceil(this.featuredProducts.length / this.slidesPerView) - 1;
    }
  }

  slideNext(): void {
    const maxSlide = Math.ceil(this.featuredProducts.length / this.slidesPerView) - 1;
    if (this.currentSlide < maxSlide) {
      this.currentSlide++;
    } else {
      // Loop to the beginning
      this.currentSlide = 0;
    }
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }

  // Category products slider navigation
  slidePrevCategory(): void {
    const categoryProducts = this.getProductsByCategory(this.selectedCategory);
    if (this.currentCategorySlide > 0) {
      this.currentCategorySlide--;
    } else {
      // Loop to the end
      this.currentCategorySlide = Math.ceil(categoryProducts.length / this.slidesPerView) - 1;
    }
  }

  slideNextCategory(): void {
    const categoryProducts = this.getProductsByCategory(this.selectedCategory);
    const maxSlide = Math.ceil(categoryProducts.length / this.slidesPerView) - 1;
    if (this.currentCategorySlide < maxSlide) {
      this.currentCategorySlide++;
    } else {
      // Loop to the beginning
      this.currentCategorySlide = 0;
    }
  }

  goToCategorySlide(index: number): void {
    this.currentCategorySlide = index;
  }

  // Handle category selection
  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.currentCategorySlide = 0; // Reset to first slide when changing category

    // Update slide styles after a short delay to ensure DOM is updated
    setTimeout(() => {
      this.updateSlideStyles();
    }, 100);
  }

  // Generate array for slide indicators based on number of slides
  getSlideIndicators(totalItems: number): number[] {
    const totalSlides = Math.ceil(totalItems / this.slidesPerView);
    return Array(totalSlides).fill(0).map((_, i) => i);
  }

  loadFallbackProducts(): void {
    console.log('Loading fallback product data');

    this.products = [
      // Laptops Category
      {
        name: 'Pro Series Laptop X1',
        description: 'Ultra-thin professional laptop with 16GB RAM, 512GB SSD, and 14" 4K display',
        price: 1299.99,
        discountPrice: 1199.99,
        image: 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Laptops',
        features: ['Intel Core i7', '16GB RAM', '512GB SSD', '14" 4K Display', 'Windows 11 Pro'],
        inStock: true,
        rating: 4.8,
        bestseller: true
      },
      {
        name: 'UltraBook Pro 15',
        description: 'Premium business laptop with touchscreen display and all-day battery life',
        price: 1599.99,
        discountPrice: 1499.99,
        image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Laptops',
        features: ['Intel Core i9', '32GB RAM', '1TB SSD', '15.6" 4K Touchscreen', 'Windows 11 Pro', '18-hour battery'],
        inStock: true,
        rating: 4.9,
        new: true
      },
      {
        name: 'Developer Workstation DX7',
        description: 'High-performance laptop designed for software development and content creation',
        price: 2199.99,
        image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Laptops',
        features: ['AMD Ryzen 9', '64GB RAM', '2TB NVMe SSD', '17" 4K Display', 'NVIDIA RTX 4080', 'Ubuntu Linux'],
        inStock: true,
        rating: 4.7
      },
      {
        name: 'Budget Office Laptop B10',
        description: 'Affordable laptop for everyday office tasks and web browsing',
        price: 699.99,
        discountPrice: 649.99,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Laptops',
        features: ['Intel Core i5', '8GB RAM', '256GB SSD', '15.6" Full HD Display', 'Windows 11 Home'],
        inStock: true,
        rating: 4.3
      },

      // Servers Category
      {
        name: 'Enterprise Server S500',
        description: 'High-performance server solution for small to medium businesses with advanced security features',
        price: 2499.99,
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Servers',
        features: ['Intel Xeon Processor', '32GB ECC RAM', '4TB RAID Storage', 'Redundant Power Supply', 'Enterprise Security Suite'],
        inStock: true,
        rating: 4.9
      },
      {
        name: 'Cloud Server C1000',
        description: 'Scalable cloud server solution with high availability and disaster recovery',
        price: 3999.99,
        discountPrice: 3799.99,
        image: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Servers',
        features: ['Dual Intel Xeon Processors', '128GB ECC RAM', '12TB RAID 10 Storage', 'Redundant Power & Cooling', 'Cloud Management Console'],
        inStock: true,
        rating: 5.0,
        new: true
      },
      {
        name: 'Database Server DB200',
        description: 'Optimized server for high-performance database applications with fast I/O',
        price: 4299.99,
        image: 'https://images.unsplash.com/photo-1600267204091-5c1ab8b10c02?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Servers',
        features: ['AMD EPYC Processor', '256GB ECC RAM', '8TB NVMe SSD Array', 'Enterprise Database Optimization', '24/7 Support'],
        inStock: false,
        rating: 4.8
      },

      // Software Category
      {
        name: 'CyberShield Pro',
        description: 'Complete cybersecurity software suite with real-time threat detection and prevention',
        price: 299.99,
        discountPrice: 249.99,
        image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Software',
        features: ['Real-time Threat Detection', 'Firewall Protection', 'Ransomware Shield', 'Password Manager', 'VPN Service'],
        inStock: true,
        rating: 4.7
      },
      {
        name: 'DevOps Automation Suite',
        description: 'Comprehensive CI/CD pipeline automation software for development teams',
        price: 499.99,
        image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Software',
        features: ['Automated Testing', 'Continuous Integration', 'Deployment Automation', 'Infrastructure as Code', 'Monitoring & Alerts'],
        inStock: true,
        rating: 4.6,
        bestseller: true
      },
      {
        name: 'Enterprise CRM Solution',
        description: 'Customer relationship management software with AI-powered insights',
        price: 799.99,
        discountPrice: 699.99,
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Software',
        features: ['Customer Analytics', 'Sales Pipeline Management', 'AI Recommendations', 'Email Marketing', 'Mobile App'],
        inStock: true,
        rating: 4.5
      },
      {
        name: 'Data Analytics Platform',
        description: 'Business intelligence and data visualization software for data-driven decisions',
        price: 1299.99,
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Software',
        features: ['Interactive Dashboards', 'Real-time Analytics', 'Data Integration', 'Predictive Modeling', 'Custom Reports'],
        inStock: true,
        rating: 4.8,
        new: true
      },

      // Cloud Services Category
      {
        name: 'CloudStore Enterprise',
        description: 'Secure cloud storage solution with 5TB capacity and advanced team collaboration features',
        price: 199.99,
        discountPrice: 179.99,
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Cloud Services',
        features: ['5TB Storage', 'End-to-End Encryption', 'Team Collaboration Tools', 'Automatic Backup', 'File Version History'],
        inStock: true,
        rating: 4.6
      },
      {
        name: 'Virtual Desktop Infrastructure',
        description: 'Cloud-based virtual desktop solution for remote work and BYOD environments',
        price: 349.99,
        image: 'https://images.unsplash.com/photo-1607706189992-eae578626c86?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Cloud Services',
        features: ['Windows & Linux Desktops', 'Application Virtualization', 'Secure Remote Access', 'Performance Monitoring', 'User Management'],
        inStock: true,
        rating: 4.7,
        bestseller: true
      },
      {
        name: 'Cloud Backup & Recovery',
        description: 'Enterprise-grade backup solution with rapid disaster recovery capabilities',
        price: 249.99,
        discountPrice: 229.99,
        image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Cloud Services',
        features: ['Automated Backups', 'Point-in-time Recovery', 'Ransomware Protection', 'Compliance Reporting', 'Multi-site Replication'],
        inStock: true,
        rating: 4.9
      },

      // Networking Category
      {
        name: 'Enterprise WiFi System',
        description: 'Complete wireless networking solution for office environments with mesh technology',
        price: 899.99,
        image: 'https://images.unsplash.com/photo-1563770660941-10a63607957a?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Networking',
        features: ['Mesh WiFi Technology', 'Multi-SSID Support', 'Traffic Prioritization', 'Guest Network', 'Advanced Security'],
        inStock: true,
        rating: 4.7,
        new: true
      },
      {
        name: 'Network Security Gateway',
        description: 'All-in-one security appliance with firewall, VPN, and intrusion prevention',
        price: 1299.99,
        discountPrice: 1199.99,
        image: 'https://images.unsplash.com/photo-1562408590-e32931084e23?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Networking',
        features: ['Next-Gen Firewall', 'Site-to-Site VPN', 'Intrusion Prevention', 'Content Filtering', 'Traffic Analysis'],
        inStock: true,
        rating: 4.8,
        bestseller: true
      },
      {
        name: 'Managed Network Switch',
        description: '24-port gigabit managed switch with PoE+ for enterprise networks',
        price: 799.99,
        image: 'https://images.unsplash.com/photo-1648731909429-8c9e8e0e1d58?w=800&auto=format&fit=crop&q=80&ixlib=rb-4.0.3',
        category: 'Networking',
        features: ['24 Gigabit Ports', 'PoE+ on All Ports', 'VLAN Support', 'Link Aggregation', 'QoS Management'],
        inStock: false,
        rating: 4.6
      },

      // Security Category
      {
        name: 'Video Surveillance System',
        description: 'Complete IP camera system with 4K resolution and AI-powered motion detection',
        price: 1499.99,
        discountPrice: 1399.99,
        image: 'https://images.unsplash.com/photo-1557317605-7457348f748d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2VjdXJpdHklMjBjYW1lcmF8ZW58MHx8MHx8fDA%3D',
        category: 'Security',
        features: ['4K Resolution', 'AI Motion Detection', 'Night Vision', 'Cloud Storage', 'Mobile App Access'],
        inStock: true,
        rating: 4.7
      },
      {
        name: 'Biometric Access Control',
        description: 'Fingerprint and facial recognition system for secure facility access',
        price: 1299.99,
        image: 'https://images.unsplash.com/photo-1614064642639-e398cf05badb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmlvbWV0cmljfGVufDB8fDB8fHww',
        category: 'Security',
        features: ['Fingerprint Scanner', 'Facial Recognition', 'RFID Card Reader', 'Mobile Access', 'Audit Trails'],
        inStock: true,
        rating: 4.9,
        new: true
      }
    ];

    // Get unique categories
    this.categories = [...new Set(this.products.map(product => product.category))];

    // Set default selected category if categories exist
    if (this.categories.length > 0) {
      this.selectedCategory = this.categories[0];
    }

    // Set featured products
    this.featuredProducts = this.products.filter(product => product.bestseller || product.new);
  }
}
