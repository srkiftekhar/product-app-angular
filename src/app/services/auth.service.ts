import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  isLogin = false;

  constructor(private routes: Router) {}

  onLogin() {
    this.isLogin = true;
    this.routes.navigate(['/home']);
  }

  onLogout() {
    this.isLogin = false;
  }
}
