import { Injectable } from '@angular/core';
import {
  Router,
  CanActivate,
  CanActivateFn,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.auth.isLogin) {
      alert('You are already logged in! Please logout first.');
      this.router.navigate(['/home']);
      return false;
    }
    return true;
  }
}
