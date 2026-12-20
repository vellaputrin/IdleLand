
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  IonContent,
  IonIcon,
  AlertController
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  leafOutline,
  notificationsOutline,
  searchOutline,
  locationOutline,
  mapOutline,
  layersOutline,
  analyticsOutline,
  arrowForwardOutline,
  personCircleOutline,
  logOutOutline
} from 'ionicons/icons';

import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonIcon
  ],
})
export class DashboardPage {

  userName = 'Pengguna';
  userEmail = '';

  isProfileMenuOpen = false;
  isLoggingOut = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private alertController: AlertController
  ) {

    addIcons({
      leafOutline,
      notificationsOutline,
      searchOutline,
      locationOutline,
      mapOutline,
      layersOutline,
      analyticsOutline,
      arrowForwardOutline,
      personCircleOutline,
      logOutOutline
    });

    this.loadUserProfile();
  }

  // LOAD USER PROFILE
  loadUserProfile() {
    const user = this.authService.getCurrentUser();

    if (user) {
      this.userName = user.displayName || 'Pengguna';
      this.userEmail = user.email || '';
    }
  }

  // TOGGLE PROFILE MENU
  toggleProfileMenu() {
    this.isProfileMenuOpen = !this.isProfileMenuOpen;
  }

  // LOGOUT CONFIRMATION
  async logout() {

    if (this.isLoggingOut) {
      return;
    }

    const alert = await this.alertController.create({
      header: 'Keluar dari IdleLand?',
      message: 'Apakah kamu yakin ingin mengakhiri sesi dan keluar dari akunmu?',
      buttons: [
        {
          text: 'Tetap di Sini',
          role: 'cancel',
          cssClass: 'idleland-cancel-button'
        },
        {
          text: 'Ya, Logout',
          role: 'confirm',
          cssClass: 'idleland-logout-button',
          handler: () => {
            this.processLogout();
          }
        }
      ],
      backdropDismiss: false,
      cssClass: 'idleland-confirm-alert'
    });

    await alert.present();
  }

  // PROCESS LOGOUT
  async processLogout() {

    this.isLoggingOut = true;

    try {

      await this.authService.logout();

      this.isProfileMenuOpen = false;

      await this.router.navigate(['/login']);

    } catch (error) {

      const alert = await this.alertController.create({
        header: 'Logout Gagal',
        message: 'Terjadi kesalahan saat keluar dari akun. Silakan coba kembali.',
        buttons: ['OK'],
        cssClass: 'idleland-confirm-alert'
      });

      await alert.present();

    } finally {
      this.isLoggingOut = false;
    }
  }

}
