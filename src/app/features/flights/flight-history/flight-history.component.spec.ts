import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightHistoryComponent } from './flight-history.component';

describe('FlightHistoryComponent', () => {
  let component: FlightHistoryComponent;
  let fixture: ComponentFixture<FlightHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightHistoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightHistoryComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
