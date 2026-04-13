import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SigmaApprovaModalComponent } from './sigma-approva-modal.component';

describe('SigmaApprovaModalComponent', () => {
  let component: SigmaApprovaModalComponent;
  let fixture: ComponentFixture<SigmaApprovaModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SigmaApprovaModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SigmaApprovaModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
