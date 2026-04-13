import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailMatchingExternalComponent } from './detail-matching-external.component';

describe('DetailMatchingExternalComponent', () => {
  let component: DetailMatchingExternalComponent;
  let fixture: ComponentFixture<DetailMatchingExternalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailMatchingExternalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailMatchingExternalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
