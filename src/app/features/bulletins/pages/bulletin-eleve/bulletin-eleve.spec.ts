import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BulletinEleve } from './bulletin-eleve';

describe('BulletinEleve', () => {
  let component: BulletinEleve;
  let fixture: ComponentFixture<BulletinEleve>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BulletinEleve],
    }).compileComponents();

    fixture = TestBed.createComponent(BulletinEleve);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
