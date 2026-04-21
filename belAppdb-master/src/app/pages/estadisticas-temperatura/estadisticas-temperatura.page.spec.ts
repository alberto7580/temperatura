import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EstadisticasTemperaturaPage } from './estadisticas-temperatura.page';

describe('EstadisticasTemperaturaPage', () => {
  let component: EstadisticasTemperaturaPage;
  let fixture: ComponentFixture<EstadisticasTemperaturaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EstadisticasTemperaturaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
