import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SerieForm } from './serie-form';

describe('SerieForm', () => {
  let component: SerieForm;
  let fixture: ComponentFixture<SerieForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SerieForm],
    }).compileComponents();

    fixture = TestBed.createComponent(SerieForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
