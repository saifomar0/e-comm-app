import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopBrandsComponent } from './pop-brands.component';

describe('PopBrandsComponent', () => {
  let component: PopBrandsComponent;
  let fixture: ComponentFixture<PopBrandsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopBrandsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopBrandsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
