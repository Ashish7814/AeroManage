import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplateGenerateComponent } from './template-generate.component';

describe('TemplateGenerateComponent', () => {
  let component: TemplateGenerateComponent;
  let fixture: ComponentFixture<TemplateGenerateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateGenerateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemplateGenerateComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
