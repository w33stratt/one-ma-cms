import { TestBed } from '@angular/core/testing';

import { DetailApprovalService } from './detail-approval-service';

describe('DetailApprovalService', () => {
  let service: DetailApprovalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DetailApprovalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
