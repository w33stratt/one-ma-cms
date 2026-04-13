import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataPenghasilanPengeluaranComponent } from './data-penghasilan-pengeluaran.component';

describe('DataPenghasilanPengeluaranComponent', () => {
  let component: DataPenghasilanPengeluaranComponent;
  let fixture: ComponentFixture<DataPenghasilanPengeluaranComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataPenghasilanPengeluaranComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataPenghasilanPengeluaranComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
