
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
  personOutline,
  mailOutline,
  lockClosedOutline,
  eyeOutline,
  eyeOffOutline
} from 'ionicons/icons';

import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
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
export class RegisterPage {

  name = '';
  email = '';
  password = '';
  confirmPassword = '';

  showPassword = false;
  showConfirmPassword = false;
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private alertController: AlertController
  ) {
    addIcons({
      leafOutline,
      personOutline,
      mailOutline,
      lockClosedOutline,
      eyeOutline,
      eyeOffOutline
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  async showMessage(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK'],
      backdropDismiss: false,
      cssClass: 'register-custom-alert'
    });

    await alert.present();
  }

  async register() {
    if (
      !this.name.trim() ||
      !this.email.trim() ||
      !this.password ||
      !this.confirmPassword
    ) {
      await this.showMessage(
        'Data Belum Lengkap',
        'Silakan lengkapi semua kolom pendaftaran.'
      );
      return;
    }

    if (this.password.length < 6) {
      await this.showMessage(
        'Password Tidak Valid',
        'Password minimal harus terdiri dari 6 karakter.'
      );
      return;
    }

    if (this.password !== this.confirmPassword) {
      await this.showMessage(
        'Password Tidak Cocok',
        'Pastikan password dan konfirmasi password sama.'
      );
      return;
    }

    this.isLoading = true;

    try {
      await this.authService.register(
        this.name.trim(),
        this.email.trim(),
        this.password
      );

      const alert = await this.alertController.create({
        header: 'Akun Berhasil Dibuat!',
        message: `Selamat datang di IdleLand, ${this.name.trim()}! Akun kamu sudah berhasil didaftarkan. Silakan login untuk melanjutkan.`,
        buttons: [
          {
            text: 'Ke Halaman Login',
            handler: () => {
              this.router.navigate(['/login']);
            }
          }
        ],
        backdropDismiss: false,
        cssClass: 'register-custom-alert'
      });

      await alert.present();

    } catch (error: any) {
      console.error('Register error:', error);

      let message = 'Pendaftaran gagal. Silakan coba kembali.';

      if (error.code === 'auth/email-already-in-use') {
        message = 'Email ini sudah terdaftar. Silakan gunakan email lain.';
      } else if (error.code === 'auth/invalid-email') {
        message = 'Format email tidak valid.';
      } else if (error.code === 'auth/weak-password') {
        message = 'Password terlalu lemah. Gunakan minimal 6 karakter.';
      } else if (error.code === 'auth/network-request-failed') {
        message = 'Koneksi internet bermasalah.';
      } else if (error.code === 'auth/operation-not-allowed') {
        message = 'Metode Email/Password belum aktif di Firebase.';
      } else if (error.code === 'PERMISSION_DENIED') {
        message = 'Profil gagal disimpan ke database. Periksa Firebase Realtime Database Rules.';
      }

      await this.showMessage('Pendaftaran Gagal', message);

    } finally {
      this.isLoading = false;
    }
  }
}
