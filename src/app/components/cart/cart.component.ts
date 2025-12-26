import { Component, OnInit } from '@angular/core';
import { CartService, CartItem } from '../../services/cart.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems$: Observable<CartItem[]>;
  cartTotal$: Observable<number>;
  showQRCode = false;
  qrCodeData = '';
  today = new Date();
  receiptId = '';

  constructor(private cartService: CartService) {
    this.cartItems$ = this.cartService.getCartItems();
    this.cartTotal$ = this.cartService.getCartTotal();
  }

  ngOnInit(): void {
  }

  // Update item quantity
  updateQuantity(item: CartItem, quantity: number): void {
    this.cartService.updateItemQuantity(item.id, item.type, quantity);
  }

  // Handle quantity change from input
  onQuantityChange(event: Event, item: CartItem): void {
    const input = event.target as HTMLInputElement;
    const newQuantity = parseInt(input.value, 10);
    if (!isNaN(newQuantity) && newQuantity > 0) {
      this.updateQuantity(item, newQuantity);
    }
  }

  // Remove item from cart
  removeItem(item: CartItem): void {
    this.cartService.removeItem(item.id, item.type);
  }

  // Clear cart
  clearCart(): void {
    this.cartService.clearCart();
  }

  // Generate QR code for checkout
  generateQRCode(): void {
    // Set QR code data to a friendly multiline purchase success message
    const purchaseDate = new Date().toLocaleString();
    this.qrCodeData = `Thank you for your purchase!\nYour transaction was successful.\nDate: ${purchaseDate}`;
    this.showQRCode = true;
  }

  // Generate a unique receipt ID
  generateReceiptId(): string {
    if (!this.receiptId) {
      const timestamp = new Date().getTime();
      const random = Math.floor(Math.random() * 10000);
      this.receiptId = `REC-${timestamp}-${random}`;
    }
    return this.receiptId;
  }

  // Close QR code modal
  closeQRCode(): void {
    this.showQRCode = false;
    // Reset receipt ID for next purchase
    this.receiptId = '';
  }

  // Print receipt
  printReceipt(): void {
    // Create a window to print
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Please allow popups to print your receipt');
      return;
    }

    // Get cart data
    let cartItems: CartItem[] = [];
    let cartTotal = 0;
    this.cartItems$.subscribe(items => cartItems = items);
    this.cartTotal$.subscribe(total => cartTotal = total);

    // Calculate tax and final total
    const tax = cartTotal * 0.1;
    const finalTotal = cartTotal + tax;

    // Create receipt HTML
    const receiptHtml = `
      <html>
        <head>
          <title>TechGuru Receipt #${this.generateReceiptId()}</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              max-width: 800px;
              margin: 0 auto;
              padding: 20px;
            }
            .receipt {
              border: 1px solid #ddd;
              padding: 20px;
              border-radius: 10px;
            }
            .receipt-header {
              display: flex;
              justify-content: space-between;
              border-bottom: 1px dashed #ddd;
              padding-bottom: 20px;
              margin-bottom: 20px;
            }
            .company-info {
              font-weight: bold;
            }
            .receipt-id {
              color: #666;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
            }
            th, td {
              padding: 10px;
              text-align: left;
              border-bottom: 1px solid #eee;
            }
            th {
              background-color: #f5f5f5;
            }
            .total-row {
              font-weight: bold;
            }
            .receipt-footer {
              text-align: center;
              margin-top: 30px;
              color: #666;
              font-size: 14px;
            }
            @media print {
              body {
                print-color-adjust: exact;
                -webkit-print-color-adjust: exact;
              }
            }
          </style>
        </head>
        <body>
          <div class="receipt">
            <div class="receipt-header">
              <div class="company-info">
                <h1>TechGuru IT Services</h1>
                <p>Your Trusted Technology Partner</p>
              </div>
              <div class="receipt-info">
                <p class="receipt-id">Receipt #: ${this.generateReceiptId()}</p>
                <p>Date: ${new Date().toLocaleString()}</p>
              </div>
            </div>

            <h2>Purchase Receipt</h2>

            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Type</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                ${cartItems.map(item => `
                  <tr>
                    <td>${item.name}</td>
                    <td>${item.type === 'product' ? 'Product' : 'Service'}</td>
                    <td>$${item.price.toFixed(2)}</td>
                    <td>${item.quantity}</td>
                    <td>$${(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                `).join('')}
                <tr>
                  <td colspan="4" style="text-align: right;">Subtotal:</td>
                  <td>$${cartTotal.toFixed(2)}</td>
                </tr>
                <tr>
                  <td colspan="4" style="text-align: right;">Tax (10%):</td>
                  <td>$${tax.toFixed(2)}</td>
                </tr>
                <tr class="total-row">
                  <td colspan="4" style="text-align: right;">Total:</td>
                  <td>$${finalTotal.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>

            <div class="receipt-footer">
              <p>Thank you for your purchase!</p>
              <p>For any questions, please contact support@techguru.com</p>
            </div>
          </div>
          <script>
            // Auto print and close
            window.onload = function() {
              window.print();
              // Don't close automatically to allow user to see the receipt
              // setTimeout(function() { window.close(); }, 500);
            };
          </script>
        </body>
      </html>
    `;

    // Write to the window and print
    printWindow.document.open();
    printWindow.document.write(receiptHtml);
    printWindow.document.close();
  }
}
