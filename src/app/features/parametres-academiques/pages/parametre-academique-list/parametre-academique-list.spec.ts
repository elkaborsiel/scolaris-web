import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametreAcademiqueList } from './parametre-academique-list';

describe('ParametreAcademiqueList', () => {
  let component: ParametreAcademiqueList;
  let fixture: ComponentFixture<ParametreAcademiqueList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParametreAcademiqueList],
    }).compileComponents();

    fixture = TestBed.createComponent(ParametreAcademiqueList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
