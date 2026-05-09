import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingPassengerComponent } from './booking-passenger.component';

describe('BookingPassengerComponent', () => {
  let component: BookingPassengerComponent;
  let fixture: ComponentFixture<BookingPassengerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingPassengerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingPassengerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
