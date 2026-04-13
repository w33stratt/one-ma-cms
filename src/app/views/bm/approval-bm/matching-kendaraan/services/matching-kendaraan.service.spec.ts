import { TestBed } from '@angular/core/testing';

import { MatchingKendaraanService } from './matching-kendaraan.service';

describe('MatchingKendaraanService', () => {
  let service: MatchingKendaraanService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MatchingKendaraanService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
