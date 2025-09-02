import { TestBed } from '@angular/core/testing';

import { Combined } from './combined';

describe('Combined', () => {
  let service: Combined;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Combined);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
