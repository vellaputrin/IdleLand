
import {
  Component,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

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
  logOutOutline,
  timeOutline,
  addCircleOutline,
  createOutline
} from 'ionicons/icons';

import { AuthService } from '../core/auth.service';
import { LandService, Land } from '../core/land.service';

interface RecentActivity {
  id: string;
  name: string;
  action: string;
  date: string;
  timestamp: number;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IonContent,
    IonIcon
  ],
})
export class DashboardPage {

  userName = 'Pengguna';
  userEmail = '';

  isProfileMenuOpen = false;
  isLoggingOut = false;
  isLoadingData = false;

  totalLocations = 0;
  totalAreaHa = 0;
  totalMapped = 0;
  totalPotential = 0;

  recentActivities: RecentActivity[] = [];

  constructor(
    private authService: AuthService,
    private landService: LandService,
    private router: Router,
    private alertController: AlertController,
    private cdr: ChangeDetectorRef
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
      logOutOutline,
      timeOutline,
      addCircleOutline,
      createOutline
    });

    this.loadUserProfile();
  }

  // MEMUAT DATA SETIAP KALI DASHBOARD DIBUKA
  ionViewWillEnter() {
    this.loadDashboardData();
  }

  // LOAD USER PROFILE
  loadUserProfile() {
    const user = this.authService.getCurrentUser();

    if (user) {
      this.userName = user.displayName || 'Pengguna';
      this.userEmail = user.email || '';
    }
  }

  // MEMUAT STATISTIK DAN AKTIVITAS TERBARU
  async loadDashboardData() {
    this.isLoadingData = true;

    try {
      const lands = await this.landService.getLands();

      // TOTAL LOKASI
      this.totalLocations = lands.length;

      // TOTAL LUAS DALAM HEKTARE
      const totalArea = lands.reduce(
        (total, land) => total + (Number(land.area) || 0),
        0
      );

      this.totalAreaHa = totalArea / 10000;

      // TOTAL LAHAN YANG MEMILIKI KOORDINAT
      this.totalMapped = lands.filter(
        land =>
          land.latitude !== null &&
          land.latitude !== undefined &&
          land.longitude !== null &&
          land.longitude !== undefined
      ).length;

      // TOTAL LAHAN YANG SUDAH MEMILIKI POTENSI
      this.totalPotential = lands.filter(
        land => !!land.potential
      ).length;

      // MENYUSUN AKTIVITAS TERBARU
      this.recentActivities = lands
        .map((land: Land) => {
          const isUpdated = !!land.updatedAt;
          const activityDate = isUpdated
            ? land.updatedAt!
            : land.createdAt || '';

          return {
            id: land.id || '',
            name: land.name,
            action: isUpdated
              ? 'Data lahan diperbarui'
              : 'Data lahan ditambahkan',
            date: activityDate,
            timestamp: activityDate
              ? new Date(activityDate).getTime()
              : 0
          };
        })
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 5);

    } catch (error) {
      console.error('Gagal memuat Dashboard:', error);
    } finally {
      this.isLoadingData = false;
      this.cdr.detectChanges();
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
