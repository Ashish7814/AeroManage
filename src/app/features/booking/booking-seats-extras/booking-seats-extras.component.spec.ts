import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingSeatsExtrasComponent } from './booking-seats-extras.component';

describe('BookingSeatsExtrasComponent', () => {
  let component: BookingSeatsExtrasComponent;
  let fixture: ComponentFixture<BookingSeatsExtrasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingSeatsExtrasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookingSeatsExtrasComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
