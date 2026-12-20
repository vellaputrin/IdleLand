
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
  arrowBackOutline,
  lockOpenOutline
} from 'ionicons/icons';

import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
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
export class ForgotPasswordPage {

  email = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private alertController: AlertController
  ) {
    addIcons({
      leafOutline,
      mailOutline,
      arrowBackOutline,
      lockOpenOutline
    });
  }

  async showMessage(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK'],
      cssClass: 'register-custom-alert'
    });

    await alert.present();
  }

  async resetPassword() {

    // Validasi email kosong
    if (!this.email.trim()) {
      await this.showMessage(
        'Email Belum Diisi',
        'Silakan masukkan alamat email terlebih dahulu.'
      );
      return;
    }

    // Validasi format email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(this.email.trim())) {
      await this.showMessage(
        'Email Tidak Valid',
        'Masukkan alamat email dengan format yang benar.'
      );
      return;
    }

    this.isLoading = true;

    try {

      await this.authService.resetPassword(
        this.email.trim()
      );

      const alert = await this.alertController.create({
        header: 'Email Reset Terkirim!',
        message: 'Instruksi untuk mengatur ulang password telah dikirim ke email kamu. Silakan periksa kotak masuk atau folder spam.',
        buttons: [
          {
            text: 'Kembali ke Login',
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

      let message = 'Terjadi kesalahan. Silakan coba kembali.';

      if (error.code === 'auth/user-not-found') {
        message = 'Email tersebut belum terdaftar. Periksa kembali alamat email kamu.';
      } else if (error.code === 'auth/invalid-email') {
        message = 'Format alamat email tidak valid.';
      } else if (error.code === 'auth/too-many-requests') {
        message = 'Terlalu banyak permintaan. Silakan coba beberapa saat lagi.';
      } else if (error.code === 'auth/network-request-failed') {
        message = 'Koneksi internet bermasalah. Periksa koneksi kamu.';
      }

      await this.showMessage(
        'Reset Password Gagal',
        message
      );

    } finally {
      this.isLoading = false;
    }
  }

}
