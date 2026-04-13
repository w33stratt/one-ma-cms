import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SummaryPrescreeningKendaraanComponent } from './summary-prescreening-kendaraan.component';

describe('SummaryPrescreeningKendaraanComponent', () => {
  let component: SummaryPrescreeningKendaraanComponent;
  let fixture: ComponentFixture<SummaryPrescreeningKendaraanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SummaryPrescreeningKendaraanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SummaryPrescreeningKendaraanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
