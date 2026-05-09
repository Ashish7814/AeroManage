import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignCrewComponent } from './assign-crew.component';

describe('AssignCrewComponent', () => {
  let component: AssignCrewComponent;
  let fixture: ComponentFixture<AssignCrewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignCrewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignCrewComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
