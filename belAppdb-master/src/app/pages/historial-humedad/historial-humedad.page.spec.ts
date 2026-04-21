import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HistorialHumedadPage } from './historial-humedad.page';

describe('HistorialHumedadPage', () => {
  let component: HistorialHumedadPage;
  let fixture: ComponentFixture<HistorialHumedadPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HistorialHumedadPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
