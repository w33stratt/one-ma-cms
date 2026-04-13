import { TestBed } from '@angular/core/testing';

import { DetailPengajuanService } from './detail-pengajuan.service';

describe('DetailPengajuanService', () => {
  let service: DetailPengajuanService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DetailPengajuanService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
