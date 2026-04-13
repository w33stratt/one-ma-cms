import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SigmaFinancoreModalComponent } from './sigma-financore-modal.component';

describe('SigmaFinancoreModalComponent', () => {
  let component: SigmaFinancoreModalComponent;
  let fixture: ComponentFixture<SigmaFinancoreModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SigmaFinancoreModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SigmaFinancoreModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
