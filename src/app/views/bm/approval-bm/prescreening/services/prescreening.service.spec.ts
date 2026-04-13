import { TestBed } from '@angular/core/testing';

import { PrescreeningService } from './prescreening.service';

describe('PrescreeningService', () => {
  let service: PrescreeningService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PrescreeningService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
