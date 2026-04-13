import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SummaryAnalisa5cComponent } from './summary-analisa5c.component';

describe('SummaryAnalisa5cComponent', () => {
  let component: SummaryAnalisa5cComponent;
  let fixture: ComponentFixture<SummaryAnalisa5cComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SummaryAnalisa5cComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SummaryAnalisa5cComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
