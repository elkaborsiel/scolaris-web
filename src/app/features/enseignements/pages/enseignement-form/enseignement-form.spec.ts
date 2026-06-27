import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnseignementForm } from './enseignement-form';

describe('EnseignementForm', () => {
  let component: EnseignementForm;
  let fixture: ComponentFixture<EnseignementForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnseignementForm],
    }).compileComponents();

    fixture = TestBed.createComponent(EnseignementForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
