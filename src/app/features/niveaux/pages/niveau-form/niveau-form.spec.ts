import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NiveauForm } from './niveau-form';

describe('NiveauForm', () => {
  let component: NiveauForm;
  let fixture: ComponentFixture<NiveauForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NiveauForm],
    }).compileComponents();

    fixture = TestBed.createComponent(NiveauForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
