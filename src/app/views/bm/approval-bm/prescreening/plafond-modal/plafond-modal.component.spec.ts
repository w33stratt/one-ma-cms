import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlafondModalComponent } from './plafond-modal.component';

describe('PlafondModalComponent', () => {
  let component: PlafondModalComponent;
  let fixture: ComponentFixture<PlafondModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlafondModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlafondModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
