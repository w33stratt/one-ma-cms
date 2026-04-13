import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailMSurveyKendaraanComponent } from './detail-m-survey-kendaraan.component';

describe('DetailMSurveyKendaraanComponent', () => {
  let component: DetailMSurveyKendaraanComponent;
  let fixture: ComponentFixture<DetailMSurveyKendaraanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailMSurveyKendaraanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailMSurveyKendaraanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
