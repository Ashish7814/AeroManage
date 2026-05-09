import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GateAssignmentComponent } from './gate-assignment.component';

describe('GateAssignmentComponent', () => {
  let component: GateAssignmentComponent;
  let fixture: ComponentFixture<GateAssignmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GateAssignmentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GateAssignmentComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
