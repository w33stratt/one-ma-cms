import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SummaryAwalComponent } from './summary-awal.component';

describe('SummaryAwalComponent', () => {
  let component: SummaryAwalComponent;
  let fixture: ComponentFixture<SummaryAwalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SummaryAwalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SummaryAwalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
