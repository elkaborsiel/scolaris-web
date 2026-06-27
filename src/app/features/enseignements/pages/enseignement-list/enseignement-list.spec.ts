import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnseignementList } from './enseignement-list';

describe('EnseignementList', () => {
  let component: EnseignementList;
  let fixture: ComponentFixture<EnseignementList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnseignementList],
    }).compileComponents();

    fixture = TestBed.createComponent(EnseignementList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
