import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScrollcardsComponent } from './scrollcards.component';

describe('ScrollcardsComponent', () => {
  let component: ScrollcardsComponent;
  let fixture: ComponentFixture<ScrollcardsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ScrollcardsComponent]
    });
    fixture = TestBed.createComponent(ScrollcardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
