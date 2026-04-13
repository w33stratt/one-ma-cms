import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfileKonsumenComponent } from './profile-konsumen.component';

describe('ProfileKonsumenComponent', () => {
  let component: ProfileKonsumenComponent;
  let fixture: ComponentFixture<ProfileKonsumenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileKonsumenComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfileKonsumenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
