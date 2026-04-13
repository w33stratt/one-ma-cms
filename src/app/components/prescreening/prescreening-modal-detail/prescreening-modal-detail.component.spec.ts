import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrescreeningModalDetailComponent } from './prescreening-modal-detail.component';

describe('PrescreeningModalDetailComponent', () => {
  let component: PrescreeningModalDetailComponent;
  let fixture: ComponentFixture<PrescreeningModalDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrescreeningModalDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrescreeningModalDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
