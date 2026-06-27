import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvaluationList } from './evaluation-list';

describe('EvaluationList', () => {
  let component: EvaluationList;
  let fixture: ComponentFixture<EvaluationList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvaluationList],
    }).compileComponents();

    fixture = TestBed.createComponent(EvaluationList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
