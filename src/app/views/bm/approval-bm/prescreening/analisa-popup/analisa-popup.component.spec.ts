import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnalisaPopupComponent } from './analisa-popup.component';

describe('AnalisaPopupComponent', () => {
  let component: AnalisaPopupComponent;
  let fixture: ComponentFixture<AnalisaPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalisaPopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnalisaPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
