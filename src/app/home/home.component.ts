import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
// import { Product } from '../models/product.model';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  products: Product[] = [];

  constructor(private productservice: AuthService) {}
  ngOnInit() {
    this.productservice.getProductList().subscribe((data) => {
      this.products = data;
    });
  }

  sortProducts(event: any) {
    const value = event.target.value;

    if (value === 'Low-High') {
      this.products.sort((a, b) => a.price - b.price);
    } else if (value === 'High-Low') {
      this.products.sort((a, b) => b.price - a.price);
    }
  }
}
