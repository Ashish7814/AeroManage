import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerateFlightsComponent } from './generate-flights.component';

describe('GenerateFlightsComponent', () => {
  let component: GenerateFlightsComponent;
  let fixture: ComponentFixture<GenerateFlightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenerateFlightsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenerateFlightsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
