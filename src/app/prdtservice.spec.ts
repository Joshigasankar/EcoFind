import { TestBed } from '@angular/core/testing';

import { Prdtservice } from './prdtservice';

describe('Prdtservice', () => {
  let service: Prdtservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Prdtservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
