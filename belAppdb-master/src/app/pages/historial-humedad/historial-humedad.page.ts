import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatabaseService, RegistroHum } from '../../services/database.service';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList,
  IonListHeader, IonItem, IonLabel, IonIcon,
  IonButtons, IonMenuButton, IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { waterOutline } from 'ionicons/icons';

@Component({
  selector: 'app-historial-humedad',
  templateUrl: 'historial-humedad.page.html',
  styleUrls: ['historial-humedad.page.scss'],
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonList,
    IonListHeader, IonItem, IonLabel, IonIcon,
    IonButtons, IonMenuButton, IonButton
  ]
})
export class HistorialHumedadPage implements OnInit {

  registros: RegistroHum[] = [];

  constructor(private db: DatabaseService) {
    addIcons({ waterOutline });
  }

  ngOnInit() {
    this.cargar();
  }

  ionViewWillEnter() {
    this.cargar();
  }

  cargar() {
    this.registros = this.db.getHumedades();
  }

  async limpiar() {
    await this.db.clearHumedades();
    this.registros = [];
  }
}