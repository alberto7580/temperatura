import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart } from 'chart.js/auto';
import { DatabaseService, RegistroTemp } from '../../services/database.service';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonButtons, IonMenuButton, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { thermometerOutline } from 'ionicons/icons';

@Component({
  selector: 'app-estadisticas-temperatura',
  templateUrl: 'estadisticas-temperatura.page.html',
  styleUrls: ['estadisticas-temperatura.page.scss'],
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonButtons, IonMenuButton, IonIcon
  ]
})
export class EstadisticasTemperaturaPage implements OnInit, OnDestroy {

  registros: RegistroTemp[] = [];
  maximo   = 0;
  minimo   = 0;
  promedio = 0;
  chart:   any;

  constructor(private db: DatabaseService) {
    addIcons({ thermometerOutline });
  }

  ngOnInit() {
    this.cargar();
  }

  ionViewWillEnter() {
    this.cargar();
  }

  ngOnDestroy() {
    if (this.chart) this.chart.destroy();
  }

  cargar() {
    this.registros = this.db.getTemperaturas();
    if (this.registros.length === 0) return;

    const valores = this.registros.map(r => r.valor);
    this.maximo   = Math.max(...valores);
    this.minimo   = Math.min(...valores);
    this.promedio = parseFloat((valores.reduce((a, b) => a + b, 0) / valores.length).toFixed(2));

    setTimeout(() => this.crearGrafica(), 300);
  }

  crearGrafica() {
    if (this.chart) this.chart.destroy();

    const canvas: any = document.getElementById('chartEstTemp');
    const labels      = this.registros.map((_, i) => i + 1);
    const valores     = this.registros.map(r => r.valor);

    this.chart = new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Temperatura (°C)',
            data: valores,
            borderColor: 'rgb(255, 99, 132)',
            backgroundColor: 'rgba(255, 99, 132, 0.2)',
            tension: 0.4,
            fill: true
          },
          {
            label: 'Máximo',
            data: Array(valores.length).fill(this.maximo),
            borderColor: 'red',
            borderDash: [5, 5],
            pointRadius: 0
          },
          {
            label: 'Mínimo',
            data: Array(valores.length).fill(this.minimo),
            borderColor: 'green',
            borderDash: [5, 5],
            pointRadius: 0
          },
          {
            label: 'Promedio',
            data: Array(valores.length).fill(this.promedio),
            borderColor: 'orange',
            borderDash: [5, 5],
            pointRadius: 0
          }
        ]
      },
      options: {
        scales: { y: { beginAtZero: false } }
      }
    });
  }
}