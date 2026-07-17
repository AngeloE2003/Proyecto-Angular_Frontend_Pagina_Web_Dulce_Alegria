import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bocaditos } from './bocaditos';

describe('Bocaditos', () => {
  let component: Bocaditos;
  let fixture: ComponentFixture<Bocaditos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bocaditos],
    }).compileComponents();

    fixture = TestBed.createComponent(Bocaditos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
