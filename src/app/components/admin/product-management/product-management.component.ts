import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService, Product } from '../../../services/product.service';
import { finalize } from 'rxjs/operators';

interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  startItem: number;
  endItem: number;
}

@Component({
  selector: 'app-product-management',
  templateUrl: './product-management.component.html',
  styleUrls: ['./product-management.component.css']
})
export class ProductManagementComponent implements OnInit {
  allProducts: Product[] = [];
  displayedProducts: Product[] = [];
  categories: string[] = [];
  productForm: FormGroup;
  editMode = false;
  currentProductId: string | null = null;
  loading = false;
  submitting = false;
  error = '';
  success = '';
  showForm = false;

  // Pagination properties
  pagination: PaginationInfo = {
    currentPage: 1,
    totalPages: 1,
    pageSize: 10,
    totalItems: 0,
    startItem: 0,
    endItem: 0
  };
  pageSizeOptions: number[] = [5, 10, 15, 20, 50];

  constructor(
    private productService: ProductService,
    private fb: FormBuilder
  ) {
    this.productForm = this.createProductForm();
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = '';

    this.productService.getAllProducts()
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: (response) => {
          if (response && response.success) {
            this.allProducts = response.data;
            this.pagination.totalItems = this.allProducts.length;
            this.pagination.totalPages = Math.ceil(this.pagination.totalItems / this.pagination.pageSize);
            this.extractCategories();
            this.updateDisplayedProducts();
          } else {
            this.error = 'Failed to load products';
          }
        },
        error: (err) => {
          console.error('Error loading products:', err);
          this.error = 'Failed to load products. Please try again later.';
        }
      });
  }

  extractCategories(): void {
    this.categories = [...new Set(this.allProducts.map(product => product.category))];
  }

  updateDisplayedProducts(): void {
    const startIndex = (this.pagination.currentPage - 1) * this.pagination.pageSize;
    const endIndex = Math.min(startIndex + this.pagination.pageSize, this.pagination.totalItems);

    this.displayedProducts = this.allProducts.slice(startIndex, endIndex);

    this.pagination.startItem = this.pagination.totalItems > 0 ? startIndex + 1 : 0;
    this.pagination.endItem = endIndex;
  }

  changePage(page: number): void {
    if (page < 1 || page > this.pagination.totalPages) {
      return;
    }

    this.pagination.currentPage = page;
    this.updateDisplayedProducts();
  }

  changePageSize(size: number): void {
    this.pagination.pageSize = size;
    this.pagination.totalPages = Math.ceil(this.pagination.totalItems / this.pagination.pageSize);

    // Adjust current page if it exceeds the new total pages
    if (this.pagination.currentPage > this.pagination.totalPages) {
      this.pagination.currentPage = this.pagination.totalPages || 1;
    }

    this.updateDisplayedProducts();
  }

  createProductForm(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      price: [0, [Validators.required, Validators.min(0)]],
      discountPrice: [null],
      image: ['', [Validators.required]],
      category: ['', [Validators.required]],
      features: ['', [Validators.required]],
      inStock: [true],
      rating: [0, [Validators.min(0), Validators.max(5)]],
      bestseller: [false],
      new: [false]
    });
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      return;
    }

    this.submitting = true;
    this.error = '';
    this.success = '';

    // Convert features from comma-separated string to array
    const formData = { ...this.productForm.value };
    formData.features = formData.features.split(',').map((feature: string) => feature.trim());

    if (this.editMode && this.currentProductId) {
      this.updateProduct(this.currentProductId, formData);
    } else {
      this.addProduct(formData);
    }
  }

  addProduct(product: Product): void {
    this.productService.createProduct(product)
      .pipe(finalize(() => this.submitting = false))
      .subscribe({
        next: (response) => {
          if (response && response.success) {
            this.success = 'Product added successfully!';
            this.loadProducts();
            this.resetForm();
          } else {
            this.error = 'Failed to add product';
          }
        },
        error: (err) => {
          console.error('Error adding product:', err);
          this.error = err.error?.error || 'Failed to add product. Please try again.';
        }
      });
  }

  updateProduct(id: string, product: Partial<Product>): void {
    this.productService.updateProduct(id, product)
      .pipe(finalize(() => this.submitting = false))
      .subscribe({
        next: (response) => {
          if (response && response.success) {
            this.success = 'Product updated successfully!';
            this.loadProducts();
            this.resetForm();
          } else {
            this.error = 'Failed to update product';
          }
        },
        error: (err) => {
          console.error('Error updating product:', err);
          this.error = err.error?.error || 'Failed to update product. Please try again.';
        }
      });
  }

  deleteProduct(id: string): void {
    if (!confirm('Are you sure you want to delete this product?')) {
      return;
    }

    this.loading = true;
    this.error = '';

    this.productService.deleteProduct(id)
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: (response) => {
          if (response && response.success) {
            this.success = 'Product deleted successfully!';
            this.loadProducts();
          } else {
            this.error = 'Failed to delete product';
          }
        },
        error: (err) => {
          console.error('Error deleting product:', err);
          this.error = err.error?.error || 'Failed to delete product. Please try again.';
        }
      });
  }

  editProduct(product: Product): void {
    this.editMode = true;
    this.currentProductId = product._id || null;
    this.showForm = true;

    // Create a copy of the product for the form
    const productCopy = { ...product };

    // Convert features array to comma-separated string for the form
    // We need to create a new object with the correct types for the form
    this.productForm.patchValue({
      name: productCopy.name,
      description: productCopy.description,
      price: productCopy.price,
      discountPrice: productCopy.discountPrice,
      image: productCopy.image,
      category: productCopy.category,
      features: productCopy.features.join(', '),
      inStock: productCopy.inStock,
      rating: productCopy.rating,
      bestseller: productCopy.bestseller,
      new: productCopy.new
    });
  }

  resetForm(): void {
    this.editMode = false;
    this.currentProductId = null;
    this.productForm.reset({
      inStock: true,
      rating: 0,
      bestseller: false,
      new: false,
      price: 0
    });
    this.showForm = false;
  }

  toggleForm(): void {
    if (this.editMode) {
      this.resetForm();
    } else {
      this.showForm = !this.showForm;
    }
  }
}
