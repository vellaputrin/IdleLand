
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import {
  IonContent,
  IonIcon,
  IonInput,
  IonButton,
  AlertController
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  leafOutline,
  mailOutline,
  lockClosedOutline,
  eyeOutline,
  eyeOffOutline
} from 'ionicons/icons';

import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonContent,
    IonIcon,
    IonInput,
    IonButton
  ],
})
export class LoginPage {

  email = '';
  password = '';

  showPassword = false;
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private alertController: AlertController
  ) {
    addIcons({
      leafOutline,
      mailOutline,
      lockClosedOutline,
      eyeOutline,
      eyeOffOutline
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  async showMessage(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK'],
      backdropDismiss: false,
      cssClass: 'login-custom-alert'
    });

    await alert.present();
  }

  async login() {
    if (!this.email.trim() || !this.password) {
      await this.showMessage(
        'Data Belum Lengkap',
        'Masukkan email dan password terlebih dahulu.'
      );
      return;
    }

    this.isLoading = true;

    try {
      await this.authService.login(
        this.email.trim(),
        this.password
      );

      await this.router.navigate(['/dashboard']);

    } catch (error: any) {
      console.error('Login error:', error);

      let message = 'Login gagal. Silakan coba kembali.';

      if (
        error.code === 'auth/invalid-credential' ||
        error.code === 'auth/wrong-password' ||
        error.code === 'auth/user-not-found'
      ) {
        message = 'Email atau password yang kamu masukkan salah.';
      } else if (error.code === 'auth/invalid-email') {
        message = 'Format email tidak valid.';
      } else if (error.code === 'auth/user-disabled') {
        message = 'Akun ini telah dinonaktifkan.';
      } else if (error.code === 'auth/too-many-requests') {
        message = 'Terlalu banyak percobaan login. Coba beberapa saat lagi.';
      } else if (error.code === 'auth/network-request-failed') {
        message = 'Koneksi internet bermasalah.';
      }

      await this.showMessage('Login Gagal', message);

    } finally {
      this.isLoading = false;
    }
  }
}
