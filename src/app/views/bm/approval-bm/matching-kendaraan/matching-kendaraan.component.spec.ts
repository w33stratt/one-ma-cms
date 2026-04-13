import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatchingKendaraanComponent } from './matching-kendaraan.component';

describe('MatchingKendaraanComponent', () => {
  let component: MatchingKendaraanComponent;
  let fixture: ComponentFixture<MatchingKendaraanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatchingKendaraanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatchingKendaraanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
