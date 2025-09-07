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
  filteredProducts: Product[] = [];

  constructor(private productservice: AuthService) {}
  ngOnInit() {
    this.productservice.getProductList().subscribe((data) => {
      this.products = data;

      this.filteredProducts = [...this.products];
    });

    this.productservice.searchTerm$.subscribe((term) => {
      if (!term) {
        this.filteredProducts = this.products;
      } else {
        this.filteredProducts = this.products.filter((p) =>
          p.title.toLowerCase().includes(term)
        );
      }
    });
  }

  sortProducts(event: any) {
    const value = event.target.value;

    if (value === 'Low-High') {
      this.filteredProducts.sort((a, b) => a.price - b.price);
    } else if (value === 'High-Low') {
      this.filteredProducts.sort((a, b) => b.price - a.price);
    }
  }
}
