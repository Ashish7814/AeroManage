import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddScheduleTemplateComponent } from './add-schedule-template.component';

describe('AddScheduleTemplateComponent', () => {
  let component: AddScheduleTemplateComponent;
  let fixture: ComponentFixture<AddScheduleTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddScheduleTemplateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddScheduleTemplateComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
