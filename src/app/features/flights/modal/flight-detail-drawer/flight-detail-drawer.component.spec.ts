import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightDetailDrawerComponent } from './flight-detail-drawer.component';

describe('FlightDetailDrawerComponent', () => {
  let component: FlightDetailDrawerComponent;
  let fixture: ComponentFixture<FlightDetailDrawerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightDetailDrawerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightDetailDrawerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
