import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailLahanPage } from './detail-lahan.page';

describe('DetailLahanPage', () => {
  let component: DetailLahanPage;
  let fixture: ComponentFixture<DetailLahanPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailLahanPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
