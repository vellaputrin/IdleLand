import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PetaLahanPage } from './peta-lahan.page';

describe('PetaLahanPage', () => {
  let component: PetaLahanPage;
  let fixture: ComponentFixture<PetaLahanPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PetaLahanPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
