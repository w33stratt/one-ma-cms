import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataPengajuanKreditComponent } from './data-pengajuan-kredit.component';

describe('DataPengajuanKreditComponent', () => {
  let component: DataPengajuanKreditComponent;
  let fixture: ComponentFixture<DataPengajuanKreditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataPengajuanKreditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataPengajuanKreditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
