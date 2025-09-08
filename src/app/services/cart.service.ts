import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartIems: any[] = [];

  private cartSubject = new BehaviorSubject<any[]>([]);

  cartItem$ = this.cartSubject.asObservable();

  addToCart(item: any) {
    this.cartIems.push(item);
    this.cartSubject.next(this.cartIems);
  }
}
