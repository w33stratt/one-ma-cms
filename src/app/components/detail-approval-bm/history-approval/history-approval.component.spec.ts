import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoryApprovalComponent } from './history-approval.component';

describe('HistoryApprovalComponent', () => {
  let component: HistoryApprovalComponent;
  let fixture: ComponentFixture<HistoryApprovalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoryApprovalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoryApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
