import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TambahLahanPage } from './tambah-lahan.page';

describe('TambahLahanPage', () => {
  let component: TambahLahanPage;
  let fixture: ComponentFixture<TambahLahanPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TambahLahanPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
