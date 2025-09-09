import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
import { MatDialog } from '@angular/material/dialog';
import { CheckoutDialogComponent } from './checkout-dialog/checkout-dialog.component';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})
export class CartComponent {
  cartItems: any[] = [];
  quantities: number[] = [];

  constructor(private cartService: CartService, private dialog: MatDialog) {}

  ngOnInit() {
    this.cartService.cartItem$.subscribe((items) => {
      this.cartItems = items;
      this.quantities = new Array(items.length).fill(1);
    });
  }

  countvar = 1;
  redQuant(i: number) {
    if (this.quantities[i] > 1) {
      this.quantities[i]--;
    }
  }

  incQuant(i: number) {
    this.quantities[i]++;
  }

  getTotal(): number {
    return this.cartItems.reduce(
      (sum, item, i) => sum + item.price * this.quantities[i],
      0
    );
  }

  proceedToBuy() {
    this.dialog.open(CheckoutDialogComponent, {
      width: '400px',
      data: { total: this.getTotal() },
    });
  }
}
