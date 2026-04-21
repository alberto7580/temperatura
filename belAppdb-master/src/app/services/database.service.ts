import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export interface RegistroTemp {
  valor: number;
  fecha: string;
  hora: string;
}

export interface RegistroHum {
  valor: number;
  fecha: string;
  hora: string;
}

@Injectable({ providedIn: 'root' })
export class DatabaseService {

  private temperaturas: RegistroTemp[] = [];
  private humedades: RegistroHum[] = [];

  async init() {
    // Cargar datos guardados del dispositivo
    const t = await Preferences.get({ key: 'temperaturas' });
    const h = await Preferences.get({ key: 'humedades' });
    this.temperaturas = t.value ? JSON.parse(t.value) : [];
    this.humedades    = h.value ? JSON.parse(h.value) : [];
    console.log('DB cargada desde dispositivo');
  }

  private ahora() {
    const now = new Date();
    const fecha = now.toLocaleDateString('es-MX');
    const hora  = now.toLocaleTimeString('es-MX');
    return { fecha, hora };
  }

  async insert(temp: number, hum: number) {
    const { fecha, hora } = this.ahora();

    this.temperaturas.push({ valor: temp, fecha, hora });
    this.humedades.push({ valor: hum, fecha, hora });

    // Persistir en el dispositivo
    await Preferences.set({ key: 'temperaturas', value: JSON.stringify(this.temperaturas) });
    await Preferences.set({ key: 'humedades',    value: JSON.stringify(this.humedades) });
  }

  getTemperaturas(): RegistroTemp[] {
    return this.temperaturas;
  }

  getHumedades(): RegistroHum[] {
    return this.humedades;
  }

  async clearTemperaturas() {
    this.temperaturas = [];
    await Preferences.remove({ key: 'temperaturas' });
  }

  async clearHumedades() {
    this.humedades = [];
    await Preferences.remove({ key: 'humedades' });
  }
}