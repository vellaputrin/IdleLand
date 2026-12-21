import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnalisisDetailPage } from './analisis-detail.page';

describe('AnalisisDetailPage', () => {
  let component: AnalisisDetailPage;
  let fixture: ComponentFixture<AnalisisDetailPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AnalisisDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
