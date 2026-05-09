import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateFlightStatusComponent } from './update-flight-status.component';

describe('UpdateFlightStatusComponent', () => {
  let component: UpdateFlightStatusComponent;
  let fixture: ComponentFixture<UpdateFlightStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateFlightStatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateFlightStatusComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
