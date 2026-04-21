import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EstadisticasHumedadPage } from './estadisticas-humedad.page';

describe('EstadisticasHumedadPage', () => {
  let component: EstadisticasHumedadPage;
  let fixture: ComponentFixture<EstadisticasHumedadPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EstadisticasHumedadPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
