import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAirportsComponent } from './add-airports.component';

describe('AddAirportsComponent', () => {
  let component: AddAirportsComponent;
  let fixture: ComponentFixture<AddAirportsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddAirportsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddAirportsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
