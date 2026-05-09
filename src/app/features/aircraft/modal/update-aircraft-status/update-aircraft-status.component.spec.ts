import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateAircraftStatusComponent } from './update-aircraft-status.component';

describe('UpdateAircraftStatusComponent', () => {
  let component: UpdateAircraftStatusComponent;
  let fixture: ComponentFixture<UpdateAircraftStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateAircraftStatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateAircraftStatusComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
