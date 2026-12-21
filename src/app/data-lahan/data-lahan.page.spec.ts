import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DataLahanPage } from './data-lahan.page';

describe('DataLahanPage', () => {
  let component: DataLahanPage;
  let fixture: ComponentFixture<DataLahanPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DataLahanPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
