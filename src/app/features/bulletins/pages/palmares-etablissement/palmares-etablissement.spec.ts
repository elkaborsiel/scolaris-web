import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PalmaresEtablissement } from './palmares-etablissement';

describe('PalmaresEtablissement', () => {
  let component: PalmaresEtablissement;
  let fixture: ComponentFixture<PalmaresEtablissement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PalmaresEtablissement],
    }).compileComponents();

    fixture = TestBed.createComponent(PalmaresEtablissement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
