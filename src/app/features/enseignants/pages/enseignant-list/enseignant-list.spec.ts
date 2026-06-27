import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnseignantList } from './enseignant-list';

describe('EnseignantList', () => {
  let component: EnseignantList;
  let fixture: ComponentFixture<EnseignantList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnseignantList],
    }).compileComponents();

    fixture = TestBed.createComponent(EnseignantList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
