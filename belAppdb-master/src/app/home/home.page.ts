import { Component, OnInit } from '@angular/core';
import { BleService } from '../services/ble.service';
import { DatabaseService } from '../services/database.service';
import { Chart } from 'chart.js/auto';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonItem, IonList } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonItem, IonList],
})
export class HomePage implements OnInit {

  devices: any[] = [];
  chart: any;
  tempData: number[] = [];
  humData: number[] = [];
  labels: number[] = [];
  deviceId: string = "";

  constructor(
    private ble: BleService,
    private db: DatabaseService
  ) {}

  async ngOnInit() {
    await this.ble.init();
    await this.db.init();
    this.createChart();
  }

  // ✅ SCAN CORREGIDO
  async scan() {
    this.devices = await this.ble.scan();
    console.log("DEVICES:", this.devices);
  }

  // ✅ CONNECT ROBUSTO
  async connect(device: any) {

    console.log("CLICK DEVICE:", device);

    const id = device.deviceId || device.device?.deviceId;

    if (!id) {
      console.error("No hay deviceId válido", device);
      return;
    }

    this.deviceId = id;

    try {
      await this.ble.connect(this.deviceId);

      await this.ble.startNotifications(this.deviceId, (data: any) => {

        const temp = data.temp;
        const hum = data.hum;

        console.log("DATA:", temp, hum);

        this.updateChart(temp, hum);
        this.db.insert(temp, hum);

      });

    } catch (error) {
      console.error("ERROR AL CONECTAR:", error);
    }
  }

  // ✅ REPORTE TEMPERATURA
  async loadTempReport() {
    const res: any = await this.db.getTemperaturas();

    this.labels = [];
    this.tempData = [];

    res.value.array.forEach((row: any, index: number) => {
      this.labels.push(index);
      this.tempData.push(row.temperatura);
    });

    this.chart.data.datasets[0].data = this.tempData; // ✔ CORREGIDO
    this.chart.update();
  }

  // ✅ REPORTE HUMEDAD
  async loadHumReport() {
    const res: any = await this.db.getHumedad();

    this.labels = [];
    this.humData = [];

    res.value.array.forEach((row: any, index: number) => {
      this.labels.push(index);
      this.humData.push(row.humedad);
    });

    this.chart.data.datasets[1].data = this.humData; // ✔ CORREGIDO
    this.chart.update();
  }

  // ✅ CHART
  createChart() {
    const canvas: any = document.getElementById('myChart');

    this.chart = new Chart(canvas, {
      type: 'line',
      data: {
        labels: this.labels,
        datasets: [
          {
            label: 'Temperatura',
            data: this.tempData
          },
          {
            label: 'Humedad',
            data: this.humData
          }
        ]
      },
    });
  }

  // ✅ ACTUALIZAR GRÁFICA
  updateChart(temp: number, hum: number) {
    const time = this.labels.length;

    this.labels.push(time);
    this.tempData.push(temp);
    this.humData.push(hum);

    this.chart.update();
  }
}