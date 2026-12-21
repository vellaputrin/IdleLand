
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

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
  locationOutline,
  layersOutline,
  informationCircleOutline,
  alertCircleOutline,
  refreshOutline,
  clipboardOutline
} from 'ionicons/icons';

import { LandService, Land } from '../core/land.service';

@Component({
  selector: 'app-analisis-detail',
  templateUrl: './analisis-detail.page.html',
  styleUrls: ['./analisis-detail.page.scss'],
  imports: [
    IonContent,
    IonIcon,
    IonSpinner,
    CommonModule,
    FormsModule
  ],
})
export class AnalisisDetailPage implements OnInit {

  // Data lahan
  land: Land | null = null;
  landId = '';

  isLoading = true;
  errorMessage = '';

  // Data analisis deskriptif
  analysisDescription = '';
  utilizationRecommendation = '';
  analysisConsideration = '';

  isAnalyzed = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private landService: LandService,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({
      leafOutline,
      arrowBackOutline,
      analyticsOutline,
      locationOutline,
      layersOutline,
      informationCircleOutline,
      alertCircleOutline,
      refreshOutline,
      clipboardOutline
    });
  }

  ngOnInit() {
    this.landId = this.route.snapshot.paramMap.get('id') || '';

    if (!this.landId) {
      this.errorMessage = 'ID lahan tidak ditemukan.';
      this.isLoading = false;
      return;
    }

    this.loadLandDetail();
  }

  // Load detail lahan
  async loadLandDetail() {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      const lands = await this.landService.getLands();

      this.land = lands.find(
        item => item.id === this.landId
      ) || null;

      if (!this.land) {
        this.errorMessage = 'Data lahan tidak ditemukan.';
      }
    } catch (error) {
      console.error('Gagal mengambil detail lahan:', error);

      this.errorMessage =
        'Data lahan gagal dimuat. Silakan coba kembali.';
    } finally {
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  }

  // Kembali ke daftar analisis
  goBack() {
    this.router.navigate(['/analisis-potensi']);
  }

  // Muat ulang data
  retryLoad() {
    this.loadLandDetail();
  }
}
