import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbsenceForm } from './absence-form';

describe('AbsenceForm', () => {
  let component: AbsenceForm;
  let fixture: ComponentFixture<AbsenceForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbsenceForm],
    }).compileComponents();

    fixture = TestBed.createComponent(AbsenceForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
