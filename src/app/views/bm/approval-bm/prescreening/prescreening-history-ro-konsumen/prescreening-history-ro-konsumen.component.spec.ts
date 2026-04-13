import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrescreeningHistoryRoKonsumenComponent } from './prescreening-history-ro-konsumen.component';

describe('PrescreeningHistoryRoKonsumenComponent', () => {
  let component: PrescreeningHistoryRoKonsumenComponent;
  let fixture: ComponentFixture<PrescreeningHistoryRoKonsumenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrescreeningHistoryRoKonsumenComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrescreeningHistoryRoKonsumenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
