import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataCapitalComponent } from './data-capital.component';

describe('DataCapitalComponent', () => {
  let component: DataCapitalComponent;
  let fixture: ComponentFixture<DataCapitalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataCapitalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataCapitalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
