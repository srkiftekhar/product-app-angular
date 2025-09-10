import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-switch',
  templateUrl: './switch.component.html',
  styleUrls: ['./switch.component.css'],
})
export class SwitchComponent {
  @Output() switch = new EventEmitter<boolean>();

  constructor(private router: Router) {}

  goToLogin() {
    this.switch.emit(false);
    this.router.navigate(['/login']);
  }

  goToRecordTable() {
    this.switch.emit(false);
    this.router.navigate(['/recordtable']);
  }
}
