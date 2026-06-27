import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RetardList } from './retard-list';

describe('RetardList', () => {
  let component: RetardList;
  let fixture: ComponentFixture<RetardList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RetardList],
    }).compileComponents();

    fixture = TestBed.createComponent(RetardList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
