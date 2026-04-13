import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SummaryPrescreeningComponent } from './summary-prescreening.component';

describe('SummaryPrescreeningComponent', () => {
  let component: SummaryPrescreeningComponent;
  let fixture: ComponentFixture<SummaryPrescreeningComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SummaryPrescreeningComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SummaryPrescreeningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
