import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailClusterModalComponent } from './detail-cluster-modal.component';

describe('DetailClusterModalComponent', () => {
  let component: DetailClusterModalComponent;
  let fixture: ComponentFixture<DetailClusterModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailClusterModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailClusterModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
