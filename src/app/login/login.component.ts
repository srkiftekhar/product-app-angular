import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  emailRegex = /^[^\s@]+@[^\s@]+.\[^\s@]+$/;
  passRegex = /^[0-9]{3}$/;
  // passRegex = /^[a-zA-Z0-9@]{7}$/;
  loginData = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.pattern(this.passRegex),
    ]),
  });

  constructor(private routes: Router, private auth: AuthService) {}

  isTouched = false;

  handleSubmit() {
    if (this.loginData.status === 'VALID') {
      alert('Login Successfull');
      this.routes.navigate(['/home']);
      this.auth.isLogin = true;
    } else {
      alert('Enter the Details');
    }
  }
}
