import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailHistoryRoComponent } from './detail-history-ro.component';

describe('DetailHistoryRoComponent', () => {
  let component: DetailHistoryRoComponent;
  let fixture: ComponentFixture<DetailHistoryRoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailHistoryRoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailHistoryRoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
