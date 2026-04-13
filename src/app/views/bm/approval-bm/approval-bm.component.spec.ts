import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovalBmComponent } from './approval-bm.component';

describe('ApprovalBmComponent', () => {
  let component: ApprovalBmComponent;
  let fixture: ComponentFixture<ApprovalBmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApprovalBmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApprovalBmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
