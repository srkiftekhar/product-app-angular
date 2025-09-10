import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isLogin = false;

  private searchTermSubject = new BehaviorSubject<string>('');
  searchTerm$ = this.searchTermSubject.asObservable();

  constructor(private routes: Router, private http: HttpClient) {
    const storedLogin = localStorage.getItem('isLogin');
    this.isLogin = storedLogin === 'true';
  }

  onLogin() {
    this.isLogin = true;
    localStorage.setItem('isLogin', 'true');
    this.routes.navigate(['/home']);
  }

  onLogout() {
    this.isLogin = false;
    localStorage.setItem('isLogin', 'false');
    this.routes.navigate(['/login']);
  }

  url = 'https://dummyjson.com/products';

  getProductList(): Observable<Product[]> {
    return this.http.get<any>(this.url).pipe(
      map((res) =>
        res.products.map((item: any) => ({
          id: item.id,
          title: item.title,
          img: item.thumbnail,
          description: item.description,
          category: item.category,
          price: item.price,
        }))
      )
    );
  }

  setSearchTerm(term: string) {
    this.searchTermSubject.next(term.toLowerCase());
  }
}
