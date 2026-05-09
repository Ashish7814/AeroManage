import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AircraftDetailComponent } from './aircraft-detail.component';

describe('AircraftDetailComponent', () => {
  let component: AircraftDetailComponent;
  let fixture: ComponentFixture<AircraftDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AircraftDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AircraftDetailComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
