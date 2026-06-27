import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BulletinClasse } from './bulletin-classe';

describe('BulletinClasse', () => {
  let component: BulletinClasse;
  let fixture: ComponentFixture<BulletinClasse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BulletinClasse],
    }).compileComponents();

    fixture = TestBed.createComponent(BulletinClasse);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
