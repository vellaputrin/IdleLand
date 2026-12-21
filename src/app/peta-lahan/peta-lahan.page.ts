
import {
  Component,
  AfterViewInit,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import {
  IonContent,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  leafOutline,
  arrowBackOutline,
  locationOutline,
  mapOutline
} from 'ionicons/icons';

import * as L from 'leaflet';

import { LandService } from '../core/land.service';

@Component({
  selector: 'app-peta-lahan',
  templateUrl: './peta-lahan.page.html',
  styleUrls: ['./peta-lahan.page.scss'],
  imports: [
    IonContent,
    IonIcon,
    CommonModule
  ],
})
export class PetaLahanPage implements AfterViewInit, OnDestroy {

  private map!: L.Map;

  totalLocations = 0;
  totalMapped = 0;

  constructor(
    private router: Router,
    private landService: LandService,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({
      leafOutline,
      arrowBackOutline,
      locationOutline,
      mapOutline
    });
  }

  ngAfterViewInit() {
    this.initMap();
    this.loadLandData();
  }

  // Inisialisasi peta
  initMap() {
    this.map = L.map('map', {
      center: [-7.797068, 110.370529],
      zoom: 13,
      zoomControl: true
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19
    }).addTo(this.map);
  }

  // Membuat marker khusus IdleLand
  private createLandIcon(): L.DivIcon {
    return L.divIcon({
      className: 'idleland-marker',
      html: `
        <div style="
          width: 18px;
          height: 18px;
          background: #6f9958;
          border: 3px solid #ffffff;
          border-radius: 50%;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        "></div>
      `,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
      popupAnchor: [0, -10]
    });
  }

  // Memuat data lahan dari Firebase
  async loadLandData() {
    try {
      const lands = await this.landService.getLands();

      this.totalLocations = lands.length;

      const mappedLands = lands.filter(
        land =>
          land.latitude !== null &&
          land.longitude !== null &&
          Number.isFinite(land.latitude) &&
          Number.isFinite(land.longitude)
      );

      this.totalMapped = mappedLands.length;

      // Memperbarui tampilan angka
      this.cdr.detectChanges();

      const landIcon = this.createLandIcon();

      mappedLands.forEach(land => {
        if (land.latitude === null || land.longitude === null) {
          return;
        }

        L.marker(
          [land.latitude, land.longitude],
          { icon: landIcon }
        )
          .addTo(this.map)
          .bindPopup(`
            <div style="font-family: sans-serif; line-height: 1.6;">
              <strong>${land.name}</strong><br>
              ${land.address}<br>
              Luas: ${land.area} m²
            </div>
          `);
      });

      if (mappedLands.length > 0) {
        const bounds = L.latLngBounds(
          mappedLands.map(land => [
            land.latitude!,
            land.longitude!
          ])
        );

        this.map.fitBounds(bounds, {
          padding: [40, 40],
          maxZoom: 15
        });
      }

      setTimeout(() => {
        if (this.map) {
          this.map.invalidateSize();
        }
      }, 200);

    } catch (error) {
      console.error('Gagal memuat data lahan:', error);
      this.cdr.detectChanges();
    }
  }

  // Kembali ke dashboard
  goBack() {
    this.router.navigate(['/dashboard']);
  }

  // Membersihkan peta
  ngOnDestroy() {
    if (this.map) {
      this.map.remove();
    }
  }
}
