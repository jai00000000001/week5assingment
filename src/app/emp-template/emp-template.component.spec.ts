import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpTemplateComponent } from './emp-template.component';

describe('EmpTemplateComponent', () => {
  let component: EmpTemplateComponent;
  let fixture: ComponentFixture<EmpTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpTemplateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmpTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
