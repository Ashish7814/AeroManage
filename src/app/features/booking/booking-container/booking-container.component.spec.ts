import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingContainerComponent } from './booking-container.component';

describe('BookingContainerComponent', () => {
  let component: BookingContainerComponent;
  let fixture: ComponentFixture<BookingContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingContainerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingContainerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
