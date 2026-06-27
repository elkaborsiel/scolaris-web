import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentTuteurList } from './parent-tuteur-list';

describe('ParentTuteurList', () => {
  let component: ParentTuteurList;
  let fixture: ComponentFixture<ParentTuteurList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParentTuteurList],
    }).compileComponents();

    fixture = TestBed.createComponent(ParentTuteurList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
