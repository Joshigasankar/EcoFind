import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Account1 } from './account1';

describe('Account1', () => {
  let component: Account1;
  let fixture: ComponentFixture<Account1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Account1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Account1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
