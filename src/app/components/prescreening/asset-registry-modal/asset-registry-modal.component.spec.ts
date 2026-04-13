import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssetRegistryModalComponent } from './asset-registry-modal.component';

describe('AssetRegistryModalComponent', () => {
  let component: AssetRegistryModalComponent;
  let fixture: ComponentFixture<AssetRegistryModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssetRegistryModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssetRegistryModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
