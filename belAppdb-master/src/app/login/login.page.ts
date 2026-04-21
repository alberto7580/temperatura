import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth';
import { DatabaseService } from '../services/database.service';
import {
  IonContent, IonItem, IonLabel, IonInput,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-login',
  templateUrl: 'login.page.html',
  styleUrls: ['login.page.scss'],
  imports: [
    CommonModule, FormsModule,
    IonContent, IonItem, IonLabel, IonInput, IonButton
  ]
})
export class LoginPage {

  email    = '';
  password = '';
  error    = '';

  constructor(
    private auth: AuthService,
    private db: DatabaseService,
    private router: Router
  ) {}

  async login() {
    if (!this.email || !this.password) {
      this.error = 'Completa todos los campos';
      return;
    }
    const ok = this.auth.login(this.email, this.password);
    if (ok) {
      await this.db.init();
      this.router.navigate(['/menu/scan']);
    } else {
      this.error = 'Correo o contraseña incorrectos';
    }
  }

  goRegister() {
    this.router.navigate(['/register']);
  }
}