import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoefficientMatiereForm } from './coefficient-matiere-form';

describe('CoefficientMatiereForm', () => {
  let component: CoefficientMatiereForm;
  let fixture: ComponentFixture<CoefficientMatiereForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoefficientMatiereForm],
    }).compileComponents();

    fixture = TestBed.createComponent(CoefficientMatiereForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
