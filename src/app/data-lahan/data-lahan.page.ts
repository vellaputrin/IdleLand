
import {
  Component,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import {
  IonContent,
  IonIcon,
  IonSpinner
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  leafOutline,
  arrowBackOutline,
  addOutline,
  layersOutline,
  resizeOutline,
  searchOutline,
  alertCircleOutline,
  mapOutline,
  locationOutline,
  arrowForwardOutline,
  calendarOutline
} from 'ionicons/icons';

import { LandService, Land } from '../core/land.service';

@Component({
  selector: 'app-data-lahan',
  templateUrl: './data-lahan.page.html',
  styleUrls: ['./data-lahan.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonContent,
    IonIcon,
    IonSpinner
  ],
})
export class DataLahanPage {

  lands: Land[] = [];

  isLoading = false;
  errorMessage = '';

  totalLahan = 0;
  totalLuas = 0;

  constructor(
    private landService: LandService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {
    addIcons({
      leafOutline,
      arrowBackOutline,
      addOutline,
      layersOutline,
      resizeOutline,
      searchOutline,
      alertCircleOutline,
      mapOutline,
      locationOutline,
      arrowForwardOutline,
      calendarOutline
    });
  }

  // Dipanggil setiap kali halaman Data Lahan dibuka
  ionViewWillEnter() {
    this.loadLands();
  }

  goToTambahLahan() {
    console.log('Tombol Tambah Lahan diklik');
    this.router.navigateByUrl('/tambah-lahan');
  }

  async loadLands() {
    this.isLoading = true;
    this.errorMessage = '';

    console.log('1. Mulai mengambil data lahan');

    try {
      console.log('2. Memanggil LandService...');

      this.lands = await this.landService.getLands();

      console.log('3. Data berhasil diterima:', this.lands);

      this.totalLahan = this.lands.length;

      this.totalLuas = this.lands.reduce(
        (total, land) => total + Number(land.area || 0),
        0
      );

    } catch (error) {
      console.error('GAGAL MENGAMBIL DATA LAHAN:', error);

      this.errorMessage =
        'Data lahan gagal dimuat. Silakan coba kembali.';

    } finally {
      this.isLoading = false;

      this.cdr.detectChanges();

      console.log('4. Proses pengambilan data selesai');
    }
  }
}
