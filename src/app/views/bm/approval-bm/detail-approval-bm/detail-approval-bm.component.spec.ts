import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailApprovalBmComponent } from './detail-approval-bm.component';

describe('DetailApprovalBmComponent', () => {
  let component: DetailApprovalBmComponent;
  let fixture: ComponentFixture<DetailApprovalBmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailApprovalBmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailApprovalBmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
