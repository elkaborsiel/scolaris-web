import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentTuteurForm } from './parent-tuteur-form';

describe('ParentTuteurForm', () => {
  let component: ParentTuteurForm;
  let fixture: ComponentFixture<ParentTuteurForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParentTuteurForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ParentTuteurForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
