import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth';
import {
  IonContent, IonItem, IonLabel, IonInput, IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-register',
  templateUrl: 'register.page.html',
  styleUrls: ['register.page.scss'],
  imports: [
    CommonModule, FormsModule,
    IonContent, IonItem, IonLabel, IonInput, IonButton
  ]
})
export class RegisterPage {

  nombre   = '';
  email    = '';
  password = '';
  error    = '';
  success  = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  register() {
    if (!this.nombre || !this.email || !this.password) {
      this.error = 'Completa todos los campos';
      return;
    }
    const ok = this.auth.register(this.nombre, this.email, this.password);
    if (ok) {
      this.success = 'Cuenta creada. Redirigiendo...';
      this.error   = '';
      setTimeout(() => this.router.navigate(['/login']), 1500);
    } else {
      this.error   = 'Ese correo ya está registrado';
      this.success = '';
    }
  }

  goLogin() {
    this.router.navigate(['/login']);
  }
}