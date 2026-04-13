import { TestBed } from '@angular/core/testing';

import { SummaryApprovalService } from './summary-approval.service';

describe('SummaryApprovalService', () => {
  let service: SummaryApprovalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SummaryApprovalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
