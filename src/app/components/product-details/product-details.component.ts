import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { finalize } from 'rxjs/operators';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  productId: string = '';
  product: Product | null = null;
  loading: boolean = true;
  error: string = '';
  quantity: number = 1;
  relatedProducts: Product[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    private titleService: Title
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.productId = id;
        this.loadProduct();
      } else {
        this.error = 'Product ID not found';
        this.loading = false;
      }
    });
  }

  loadProduct(): void {
    this.loading = true;
    this.error = '';

    this.productService.getProductById(this.productId)
      .pipe(
        finalize(() => this.loading = false)
      )
      .subscribe(
        response => {
          if (response && response.success && response.data) {
            this.product = response.data;
            this.titleService.setTitle(`${this.product.name} - TechGuru`);
            this.loadRelatedProducts(this.product.category);
          } else {
            this.error = 'Failed to load product details';
          }
        },
        error => {
          console.error('Error loading product:', error);
          this.error = 'Failed to load product details. Please try again later.';
        }
      );
  }

  loadRelatedProducts(category: string): void {
    this.productService.getProductsByCategory(category)
      .subscribe(
        response => {
          if (response && response.success && response.data) {
            // Filter out the current product and limit to 4 related products
            this.relatedProducts = response.data
              .filter(p => p._id !== this.productId)
              .slice(0, 4);
          }
        },
        error => {
          console.error('Error loading related products:', error);
        }
      );
  }

  addToCart(): void {
    if (this.product && this.product.inStock) {
      // Add the product to cart multiple times based on quantity
      for (let i = 0; i < this.quantity; i++) {
        this.cartService.addProductToCart(this.product);
      }
      alert(`${this.quantity} ${this.product.name} ${this.quantity > 1 ? 'have' : 'has'} been added to your cart!`);
    }
  }

  incrementQuantity(): void {
    this.quantity++;
  }

  decrementQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  onQuantityChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = parseInt(input.value, 10);
    if (!isNaN(value) && value > 0) {
      this.quantity = value;
    } else {
      this.quantity = 1;
      input.value = '1';
    }
  }

  navigateToProduct(productId: string): void {
    // Navigate to the product details page and refresh the component
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate(['/product', productId]);
    });
  }
}
