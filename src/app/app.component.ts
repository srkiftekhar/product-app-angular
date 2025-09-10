import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';
// import { style } from '@angular/animations';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  constructor(
    private routes: Router,
    public auth: AuthService,
    public cartService: CartService
  ) {}
  title = 'my-app2';

  inputBox = false;
  searchTerm: string = '';

  openInputBar() {
    this.inputBox = !this.inputBox;
  }

  loginClicked() {
    if (this.auth.isLogin == false) {
      alert('Enter the Username!');
    }
  }

  onLogout() {
    let confirmm = confirm('Are you sure wants to logout?');
    if (confirmm) {
      this.auth.onLogout();
      this.routes.navigate(['/login']);
    }
  }

  onSearchChange() {
    this.auth.setSearchTerm(this.searchTerm);
  }

  onSwitch: boolean = true;
  switchHandler(data: boolean) {
    this.onSwitch = data;
    // console.log(this.onSwitch);
  }
}
