import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ParameterAnalisisPage } from './parameter-analisis.page';

describe('ParameterAnalisisPage', () => {
  let component: ParameterAnalisisPage;
  let fixture: ComponentFixture<ParameterAnalisisPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ParameterAnalisisPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
