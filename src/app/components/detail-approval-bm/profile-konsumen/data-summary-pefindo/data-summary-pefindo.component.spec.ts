import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataSummaryPefindoComponent } from './data-summary-pefindo.component';

describe('DataSummaryPefindoComponent', () => {
  let component: DataSummaryPefindoComponent;
  let fixture: ComponentFixture<DataSummaryPefindoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataSummaryPefindoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataSummaryPefindoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
