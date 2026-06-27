import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableauHonneur } from './tableau-honneur';

describe('TableauHonneur', () => {
  let component: TableauHonneur;
  let fixture: ComponentFixture<TableauHonneur>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableauHonneur],
    }).compileComponents();

    fixture = TestBed.createComponent(TableauHonneur);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
