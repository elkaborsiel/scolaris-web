import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatistiquesMatieres } from './statistiques-matieres';

describe('StatistiquesMatieres', () => {
  let component: StatistiquesMatieres;
  let fixture: ComponentFixture<StatistiquesMatieres>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatistiquesMatieres],
    }).compileComponents();

    fixture = TestBed.createComponent(StatistiquesMatieres);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
