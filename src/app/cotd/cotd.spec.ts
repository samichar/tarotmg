import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cotd } from './cotd';

describe('Cotd', () => {
  let component: Cotd;
  let fixture: ComponentFixture<Cotd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cotd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cotd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
