import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditScheduleTemplateComponent } from './edit-schedule-template.component';

describe('EditScheduleTemplateComponent', () => {
  let component: EditScheduleTemplateComponent;
  let fixture: ComponentFixture<EditScheduleTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditScheduleTemplateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditScheduleTemplateComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
