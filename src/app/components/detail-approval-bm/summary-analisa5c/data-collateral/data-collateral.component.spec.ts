import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataCollateralComponent } from './data-collateral.component';

describe('DataCollateralComponent', () => {
  let component: DataCollateralComponent;
  let fixture: ComponentFixture<DataCollateralComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataCollateralComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataCollateralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
