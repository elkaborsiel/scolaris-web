import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RetardForm } from './retard-form';

describe('RetardForm', () => {
  let component: RetardForm;
  let fixture: ComponentFixture<RetardForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RetardForm],
    }).compileComponents();

    fixture = TestBed.createComponent(RetardForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
