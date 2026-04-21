import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HistorialTemperaturaPage } from './historial-temperatura.page';

describe('HistorialTemperaturaPage', () => {
  let component: HistorialTemperaturaPage;
  let fixture: ComponentFixture<HistorialTemperaturaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HistorialTemperaturaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
