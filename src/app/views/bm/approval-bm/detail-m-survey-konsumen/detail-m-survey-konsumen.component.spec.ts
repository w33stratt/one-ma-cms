import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailMSurveyKonsumenComponent } from './detail-m-survey-konsumen.component';

describe('DetailMSurveyKonsumenComponent', () => {
  let component: DetailMSurveyKonsumenComponent;
  let fixture: ComponentFixture<DetailMSurveyKonsumenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailMSurveyKonsumenComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailMSurveyKonsumenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
