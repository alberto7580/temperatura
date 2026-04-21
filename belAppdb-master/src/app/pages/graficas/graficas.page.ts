import { Component, OnInit, OnDestroy } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { BleService } from '../../services/ble.service';
import { DatabaseService } from '../../services/database.service';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonButtons, IonMenuButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-graficas',
  templateUrl: 'graficas.page.html',
  styleUrls: ['graficas.page.scss'],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonButtons, IonMenuButton
  ]
})
export class GraficasPage implements OnInit, OnDestroy {

  chartTemp: any;
  chartHum:  any;
  tempData:  number[] = [];
  humData:   number[] = [];
  labels:    number[] = [];

  constructor(
    private ble: BleService,
    private db: DatabaseService
  ) {}

  ngOnInit() {
    setTimeout(() => {
      this.createCharts();
      this.subscribeToData();
    }, 300);
  }

  ngOnDestroy() {
    if (this.chartTemp) this.chartTemp.destroy();
    if (this.chartHum)  this.chartHum.destroy();
  }

  createCharts() {
    const canvasTemp: any = document.getElementById('chartTemp');
    const canvasHum:  any = document.getElementById('chartHum');

    this.chartTemp = new Chart(canvasTemp, {
      type: 'line',
      data: {
        labels: this.labels,
        datasets: [{
          label: 'Temperatura (°C)',
          data: this.tempData,
          borderColor: 'rgb(255, 99, 132)',
          backgroundColor: 'rgba(255, 99, 132, 0.2)',
          tension: 0.4,
          fill: true
        }]
      },
      options: {
        animation: false,
        scales: { y: { beginAtZero: false } }
      }
    });

    this.chartHum = new Chart(canvasHum, {
      type: 'line',
      data: {
        labels: this.labels,
        datasets: [{
          label: 'Humedad (%)',
          data: this.humData,
          borderColor: 'rgb(54, 162, 235)',
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
          tension: 0.4,
          fill: true
        }]
      },
      options: {
        animation: false,
        scales: { y: { beginAtZero: false } }
      }
    });
  }

  subscribeToData() {
    // Escucha nuevos datos desde el servicio BLE
    // Los datos ya se guardan en db desde scan.page.ts
    // Aquí solo actualizamos la gráfica leyendo el último dato cada 2s
    setInterval(() => {
      const temps = this.db.getTemperaturas();
      const hums  = this.db.getHumedades();

      if (temps.length === 0) return;

      const ultimo = temps.length - 1;

      if (ultimo >= this.labels.length) {
        this.labels.push(this.labels.length);
        this.tempData.push(temps[ultimo].valor);
        this.humData.push(hums[ultimo].valor);

        this.chartTemp.update();
        this.chartHum.update();
      }
    }, 2000);
  }
}