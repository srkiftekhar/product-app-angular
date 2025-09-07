import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-scrollcards',
  templateUrl: './scrollcards.component.html',
  styleUrls: ['./scrollcards.component.css'],
})
export class ScrollcardsComponent {
  @Input() products: any[] = [];
}
