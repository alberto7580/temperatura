import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';
import {
  IonApp, IonSplitPane, IonMenu, IonHeader, IonToolbar, IonTitle,
  IonContent, IonList, IonItem, IonLabel, IonIcon,
  IonButton, IonRouterOutlet, MenuController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  bluetoothOutline, pulseOutline, thermometerOutline,
  waterOutline, barChartOutline, logOutOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-menu',
  templateUrl: 'menu.page.html',
  styleUrls: ['menu.page.scss'],
  imports: [
    IonApp, IonSplitPane, IonMenu, IonHeader, IonToolbar, IonTitle,
    IonContent, IonList, IonItem, IonLabel, IonIcon,
    IonButton, IonRouterOutlet
  ]
})
export class MenuPage {
  constructor(
    private router: Router,
    private auth: AuthService,
    private menuCtrl: MenuController
  ) {
    addIcons({
      bluetoothOutline, pulseOutline, thermometerOutline,
      waterOutline, barChartOutline, logOutOutline
    });
  }

  async navigate(path: string) {
    await this.menuCtrl.close();
    this.router.navigate([path]);
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}