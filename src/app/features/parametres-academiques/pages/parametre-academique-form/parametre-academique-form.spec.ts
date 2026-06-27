import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametreAcademiqueForm } from './parametre-academique-form';

describe('ParametreAcademiqueForm', () => {
  let component: ParametreAcademiqueForm;
  let fixture: ComponentFixture<ParametreAcademiqueForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParametreAcademiqueForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ParametreAcademiqueForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
