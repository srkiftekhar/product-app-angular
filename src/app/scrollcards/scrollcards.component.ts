import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-scrollcards',
  templateUrl: './scrollcards.component.html',
  styleUrls: ['./scrollcards.component.css'],
})
export class ScrollcardsComponent {
  @Input() products: any[] = [];

  @Output() cartItem = new EventEmitter();

  constructor(private cartService: CartService) {}

  addToCart(product: any) {
    this.cartService.addToCart(product);
  }
}
