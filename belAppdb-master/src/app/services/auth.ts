import { Injectable } from '@angular/core';

export interface User {
  nombre: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  private users: User[] = [];
  private currentUser: User | null = null;

  register(nombre: string, email: string, password: string): boolean {
    const existe = this.users.find(u => u.email === email);
    if (existe) return false; // ya registrado
    this.users.push({ nombre, email, password });
    return true;
  }

  login(email: string, password: string): boolean {
    const user = this.users.find(u => u.email === email && u.password === password);
    if (user) {
      this.currentUser = user;
      return true;
    }
    return false;
  }

  logout() {
    this.currentUser = null;
  }

  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }
}