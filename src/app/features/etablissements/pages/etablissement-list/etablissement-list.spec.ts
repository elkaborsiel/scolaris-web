import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EtablissementList } from './etablissement-list';

describe('EtablissementList', () => {
  let component: EtablissementList;
  let fixture: ComponentFixture<EtablissementList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EtablissementList],
    }).compileComponents();

    fixture = TestBed.createComponent(EtablissementList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
