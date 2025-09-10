import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartIems: any[] = [];

  private cartSubject = new BehaviorSubject<any[]>([]);

  cartItem$ = this.cartSubject.asObservable();

  count = 0;

  addToCart(item: any) {
    const exist = this.cartIems.some((obj) => obj.id === item.id);
    console.log(exist);
    if (exist) {
      return;
    }
    this.cartIems.push(item);
    this.count++;
    // this.count = this.cartIems.length;
    this.cartSubject.next([...this.cartIems]);
  }
}
