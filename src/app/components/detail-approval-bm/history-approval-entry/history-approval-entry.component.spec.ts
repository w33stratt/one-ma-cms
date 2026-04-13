import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoryApprovalEntryComponent } from './history-approval-entry.component';

describe('HistoryApprovalEntryComponent', () => {
  let component: HistoryApprovalEntryComponent;
  let fixture: ComponentFixture<HistoryApprovalEntryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoryApprovalEntryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoryApprovalEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
