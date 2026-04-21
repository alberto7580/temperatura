import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatabaseService, RegistroTemp } from '../../services/database.service';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList,
  IonListHeader, IonItem, IonLabel, IonIcon,
  IonButtons, IonMenuButton, IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { thermometerOutline } from 'ionicons/icons';

@Component({
  selector: 'app-historial-temperatura',
  templateUrl: 'historial-temperatura.page.html',
  styleUrls: ['historial-temperatura.page.scss'],
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonList,
    IonListHeader, IonItem, IonLabel, IonIcon,
    IonButtons, IonMenuButton, IonButton
  ]
})
export class HistorialTemperaturaPage implements OnInit {

  registros: RegistroTemp[] = [];

  constructor(private db: DatabaseService) {
    addIcons({ thermometerOutline });
  }

  ngOnInit() {
    this.cargar();
  }

  ionViewWillEnter() {
    this.cargar();
  }

  cargar() {
    this.registros = this.db.getTemperaturas();
  }

  async limpiar() {
    await this.db.clearTemperaturas();
    this.registros = [];
  }
}