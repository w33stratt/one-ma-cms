import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayDataSmallComponent } from './display-data-small.component';

describe('DisplayDataSmallComponent', () => {
  let component: DisplayDataSmallComponent;
  let fixture: ComponentFixture<DisplayDataSmallComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisplayDataSmallComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DisplayDataSmallComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
