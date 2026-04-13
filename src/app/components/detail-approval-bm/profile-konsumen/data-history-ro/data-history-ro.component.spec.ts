import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataHistoryRoComponent } from './data-history-ro.component';

describe('DataHistoryRoComponent', () => {
  let component: DataHistoryRoComponent;
  let fixture: ComponentFixture<DataHistoryRoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataHistoryRoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataHistoryRoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
