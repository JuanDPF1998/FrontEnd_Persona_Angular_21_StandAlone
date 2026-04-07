import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Crearoeditar } from './crearoeditar';

describe('Crearoeditar', () => {
  let component: Crearoeditar;
  let fixture: ComponentFixture<Crearoeditar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Crearoeditar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Crearoeditar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
