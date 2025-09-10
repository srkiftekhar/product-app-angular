import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { ContactComponent } from './contact/contact.component';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// import { MatCardModule } from '@angular/material/card';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { AuthGuard } from './AuthGuard/auth.guard';

import { HttpClientModule } from '@angular/common/http';
import { ScrollcardsComponent } from './scrollcards/scrollcards.component';
import { RecordtableComponent } from './recordtable/recordtable.component';
import { LoginGuard } from './AuthGuard/login.guard';
import { CartComponent } from './cart/cart.component';
import { SwitchComponent } from './switch/switch.component';
import { CheckoutDialogComponent } from './cart/checkout-dialog/checkout-dialog.component';

const routes: Routes = [
  // { path: '', component: SwitchComponent },

  { path: 'switch', component: SwitchComponent, canActivate: [LoginGuard] },

  { path: 'login', component: LoginComponent, canActivate: [LoginGuard] },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'contact', component: ContactComponent, canActivate: [AuthGuard] },
  { path: 'cart', component: CartComponent },
  { path: 'recordtable', component: RecordtableComponent },
];

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    LoginComponent,
    ContactComponent,
    ScrollcardsComponent,
    RecordtableComponent,
    CartComponent,
    SwitchComponent,
    CheckoutDialogComponent,
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    ReactiveFormsModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatIconModule,
    MatDialogModule,
    HttpClientModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
