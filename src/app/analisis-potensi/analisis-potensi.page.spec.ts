import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnalisisPotensiPage } from './analisis-potensi.page';

describe('AnalisisPotensiPage', () => {
  let component: AnalisisPotensiPage;
  let fixture: ComponentFixture<AnalisisPotensiPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AnalisisPotensiPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
