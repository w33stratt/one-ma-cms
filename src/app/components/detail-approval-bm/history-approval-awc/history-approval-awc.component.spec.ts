import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoryApprovalAwcComponent } from './history-approval-awc.component';

describe('HistoryApprovalAwcComponent', () => {
  let component: HistoryApprovalAwcComponent;
  let fixture: ComponentFixture<HistoryApprovalAwcComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoryApprovalAwcComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoryApprovalAwcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
