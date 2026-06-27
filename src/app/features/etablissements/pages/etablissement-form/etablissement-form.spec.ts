import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtablissementForm } from './etablissement-form';

describe('EtablissementForm', () => {
  let component: EtablissementForm;
  let fixture: ComponentFixture<EtablissementForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EtablissementForm],
    }).compileComponents();

    fixture = TestBed.createComponent(EtablissementForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
