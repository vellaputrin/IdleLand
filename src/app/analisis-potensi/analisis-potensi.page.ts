
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  IonContent,
  IonIcon,
  IonSpinner
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  leafOutline,
  arrowBackOutline,
  analyticsOutline,
  layersOutline,
  locationOutline,
  alertCircleOutline,
  informationCircleOutline,
  pieChartOutline,
  clipboardOutline,
  documentTextOutline
} from 'ionicons/icons';

import { LandService, Land } from '../core/land.service';

@Component({
  selector: 'app-analisis-potensi',
  templateUrl: './analisis-potensi.page.html',
  styleUrls: ['./analisis-potensi.page.scss'],
  imports: [
    IonContent,
    IonIcon,
    IonSpinner,
    CommonModule
  ],
})
export class AnalisisPotensiPage implements OnInit {

  lands: Land[] = [];

  totalLands = 0;
  mappedLands = 0;
  readyForAnalysis = 0;

  isLoading = true;
  errorMessage = '';

  constructor(
    private router: Router,
    private landService: LandService,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({
      leafOutline,
      arrowBackOutline,
      analyticsOutline,
      layersOutline,
      locationOutline,
      alertCircleOutline,
      informationCircleOutline,
      pieChartOutline,
      clipboardOutline,
      documentTextOutline
    });
  }

  ngOnInit() {
    this.loadLandData();
  }

  // Memuat data lahan dari Firebase
  async loadLandData() {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      this.lands = await this.landService.getLands();

      this.totalLands = this.lands.length;

      this.mappedLands = this.lands.filter(land =>
        land.latitude !== null &&
        land.longitude !== null &&
        Number.isFinite(Number(land.latitude)) &&
        Number.isFinite(Number(land.longitude))
      ).length;

      this.readyForAnalysis = this.lands.filter(land =>
        Number(land.area) > 0 &&
        !!land.condition
      ).length;

    } catch (error) {
      console.error('Gagal mengambil data lahan:', error);
      this.errorMessage =
        'Data lahan gagal dimuat. Silakan coba kembali.';

    } finally {
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  }

  // Membuka halaman parameter analisis
  analyzeLand(land: Land) {
    if (!land.id) {
      console.error('ID lahan tidak ditemukan.');
      return;
    }

    this.router.navigate([
      '/parameter-analisis',
      land.id
    ]);
  }

  // Kembali ke dashboard
  goBack() {
    this.router.navigate(['/dashboard']);
  }

}
