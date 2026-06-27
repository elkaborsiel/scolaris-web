import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NiveauList } from './niveau-list';

describe('NiveauList', () => {
  let component: NiveauList;
  let fixture: ComponentFixture<NiveauList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NiveauList],
    }).compileComponents();

    fixture = TestBed.createComponent(NiveauList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
