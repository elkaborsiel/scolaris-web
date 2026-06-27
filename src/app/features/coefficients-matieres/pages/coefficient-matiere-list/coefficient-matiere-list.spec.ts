import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoefficientMatiereList } from './coefficient-matiere-list';

describe('CoefficientMatiereList', () => {
  let component: CoefficientMatiereList;
  let fixture: ComponentFixture<CoefficientMatiereList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoefficientMatiereList],
    }).compileComponents();

    fixture = TestBed.createComponent(CoefficientMatiereList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
