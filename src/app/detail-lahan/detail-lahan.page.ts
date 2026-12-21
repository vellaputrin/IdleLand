
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import {
  IonContent,
  IonIcon,
  IonSpinner
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  leafOutline,
  arrowBackOutline,
  locationOutline,
  resizeOutline,
  layersOutline,
  calendarOutline,
  mapOutline,
  navigateOutline,
  alertCircleOutline,
  documentTextOutline,
  createOutline
} from 'ionicons/icons';

import { LandService, Land } from '../core/land.service';

@Component({
  selector: 'app-detail-lahan',
  templateUrl: './detail-lahan.page.html',
  styleUrls: ['./detail-lahan.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonContent,
    IonIcon,
    IonSpinner
  ],
})
export class DetailLahanPage implements OnInit {

  land: Land | null = null;

  isLoading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private landService: LandService,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({
      leafOutline,
      arrowBackOutline,
      locationOutline,
      resizeOutline,
      layersOutline,
      calendarOutline,
      mapOutline,
      navigateOutline,
      alertCircleOutline,
      documentTextOutline,
      createOutline
    });
  }

  ngOnInit() {
    this.loadLandDetail();
  }

  async loadLandDetail() {
    this.isLoading = true;
    this.errorMessage = '';

    try {
      const id = this.route.snapshot.paramMap.get('id');

      if (!id) {
        throw new Error('ID lahan tidak ditemukan.');
      }

      const lands = await this.landService.getLands();

      this.land = lands.find((item) => item.id === id) || null;

      if (!this.land) {
        this.errorMessage = 'Data lahan tidak ditemukan.';
      }

    } catch (error) {
      console.error('Gagal mengambil detail lahan:', error);
      this.errorMessage = 'Detail lahan gagal dimuat.';
    } finally {
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  }

  goBack() {
    this.router.navigateByUrl('/data-lahan');
  }

}
