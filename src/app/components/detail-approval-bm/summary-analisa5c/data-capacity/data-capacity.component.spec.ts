import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataCapacityComponent } from './data-capacity.component';

describe('DataCapacityComponent', () => {
  let component: DataCapacityComponent;
  let fixture: ComponentFixture<DataCapacityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataCapacityComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataCapacityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
