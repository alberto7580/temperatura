import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BleService } from '../../services/ble.service';
import { DatabaseService } from '../../services/database.service';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
  IonList, IonListHeader, IonItem, IonLabel, IonIcon,
  IonButtons, IonMenuButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { bluetoothOutline, checkmarkCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-scan',
  templateUrl: 'scan.page.html',
  styleUrls: ['scan.page.scss'],
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButton,
    IonList, IonListHeader, IonItem, IonLabel, IonIcon,
    IonButtons, IonMenuButton
  ]
})
export class ScanPage {

  devices: any[]   = [];
  scanning         = false;
  connected        = false;
  connectedName    = '';

  constructor(
    private ble: BleService,
    private db: DatabaseService
  ) {
    addIcons({ bluetoothOutline, checkmarkCircleOutline });
  }

  async scan() {
    this.scanning = true;
    this.devices  = [];
    await this.ble.init();
    this.devices  = await this.ble.scan();
    this.scanning = false;
  }

  async connect(device: any) {
    const id = device.deviceId || device.device?.deviceId;
    if (!id) return;

    try {
      await this.ble.connect(id);
      this.connected     = true;
      this.connectedName = device.localName || id;

      await this.ble.startNotifications(id, async (data: any) => {
        await this.db.insert(data.temp, data.hum);
      });

    } catch (error) {
      console.error('Error al conectar:', error);
    }
  }
}