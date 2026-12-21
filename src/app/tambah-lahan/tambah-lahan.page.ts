
import {
  Component,
  ChangeDetectorRef,
  OnInit
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import {
  IonContent,
  IonIcon,
  AlertController,
  IonSpinner
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  leafOutline,
  arrowBackOutline,
  locationOutline,
  mapOutline,
  documentTextOutline,
  saveOutline,
  closeOutline,
  navigateOutline
} from 'ionicons/icons';

import { LandService, Land } from '../core/land.service';

@Component({
  selector: 'app-tambah-lahan',
  templateUrl: './tambah-lahan.page.html',
  styleUrls: ['./tambah-lahan.page.scss'],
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
export class TambahLahanPage implements OnInit {

  land = {
    name: '',
    address: '',
    area: null as number | null,
    condition: '',
    potential: '',
    description: ''
  };

  latitude: number | null = null;
  longitude: number | null = null;

  isGettingLocation = false;
  isSaving = false;
  isLoading = false;

  isEditMode = false;
  landId = '';

  constructor(
    private cdr: ChangeDetectorRef,
    private landService: LandService,
    private alertController: AlertController,
    private router: Router,
    private route: ActivatedRoute
  ) {
    addIcons({
      leafOutline,
      arrowBackOutline,
      locationOutline,
      mapOutline,
      documentTextOutline,
      saveOutline,
      closeOutline,
      navigateOutline
    });
  }

  ngOnInit() {
    this.landId = this.route.snapshot.paramMap.get('id') || '';
    this.isEditMode = !!this.landId;

    if (this.isEditMode) {
      this.loadLand();
    }
  }

  // MEMUAT DATA LAHAN UNTUK DIEDIT
  async loadLand() {
    this.isLoading = true;

    try {
      const lands = await this.landService.getLands();

      const existingLand = lands.find(
        item => item.id === this.landId
      );

      if (!existingLand) {
        await this.showAlert(
          'Data Tidak Ditemukan',
          'Data lahan yang ingin diedit tidak ditemukan.'
        );

        await this.router.navigateByUrl('/data-lahan');
        return;
      }

      this.land = {
        name: existingLand.name || '',
        address: existingLand.address || '',
        area: Number(existingLand.area) || null,
        condition: existingLand.condition || '',
        potential: existingLand.potential || '',
        description: existingLand.description || ''
      };

      this.latitude = existingLand.latitude ?? null;
      this.longitude = existingLand.longitude ?? null;

    } catch (error) {
      console.error('Gagal memuat data lahan:', error);

      await this.showAlert(
        'Gagal Memuat',
        'Data lahan tidak berhasil dimuat.'
      );

      await this.router.navigateByUrl('/data-lahan');

    } finally {
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  }

  // MENGAMBIL LOKASI GPS
  getCurrentLocation() {
    if (!navigator.geolocation) {
      alert('Browser kamu tidak mendukung fitur lokasi.');
      return;
    }

    this.isGettingLocation = true;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        this.latitude = Number(
          position.coords.latitude.toFixed(6)
        );

        this.longitude = Number(
          position.coords.longitude.toFixed(6)
        );

        this.isGettingLocation = false;
        this.cdr.detectChanges();

        console.log('Latitude:', this.latitude);
        console.log('Longitude:', this.longitude);
      },

      (error) => {
        this.isGettingLocation = false;

        let message = 'Gagal mendapatkan lokasi.';

        if (error.code === error.PERMISSION_DENIED) {
          message = 'Izin lokasi ditolak.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          message = 'Informasi lokasi tidak tersedia.';
        } else if (error.code === error.TIMEOUT) {
          message = 'Waktu pengambilan lokasi habis.';
        }

        this.cdr.detectChanges();
        alert(message);
      },

      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );
  }

  // MENYIMPAN ATAU MEMPERBARUI DATA
  async saveLand() {

    if (this.isSaving || this.isLoading) return;

    if (
      !this.land.name.trim() ||
      !this.land.address.trim() ||
      this.land.area === null ||
      !Number.isFinite(Number(this.land.area)) ||
      Number(this.land.area) <= 0 ||
      !this.land.condition ||
      !this.land.potential
    ) {
      await this.showAlert(
        'Data Belum Lengkap',
        'Mohon lengkapi seluruh informasi wajib dan pastikan luas lahan lebih dari 0.'
      );

      return;
    }

    this.isSaving = true;

    try {
      const landData: Land = {
        name: this.land.name.trim(),
        address: this.land.address.trim(),
        area: Number(this.land.area),
        condition: this.land.condition,
        potential: this.land.potential,
        description: this.land.description.trim(),
        latitude: this.latitude,
        longitude: this.longitude
      };

      if (this.isEditMode) {

        await this.landService.updateLand(
          this.landId,
          landData
        );

        await this.showAlert(
          'Berhasil!',
          'Perubahan data lahan berhasil disimpan.'
        );

        await this.router.navigateByUrl(
          `/detail-lahan/${this.landId}`
        );

      } else {

        const landId = await this.landService.addLand(
          landData
        );

        console.log(
          'Data lahan berhasil disimpan:',
          landId
        );

        await this.showAlert(
          'Berhasil!',
          'Data lahan berhasil disimpan.'
        );

        await this.router.navigateByUrl('/data-lahan');
      }

    } catch (error) {
      console.error('Gagal menyimpan data lahan:', error);

      await this.showAlert(
        'Gagal Menyimpan',
        'Data lahan belum berhasil disimpan. Silakan periksa koneksi dan coba kembali.'
      );

    } finally {
      this.isSaving = false;
      this.cdr.detectChanges();
    }
  }

  // KEMBALI KE HALAMAN SEBELUMNYA
  goBack() {
    if (this.isEditMode) {
      this.router.navigateByUrl(
        `/detail-lahan/${this.landId}`
      );
    } else {
      this.router.navigateByUrl('/data-lahan');
    }
  }

  // ALERT NOTIFIKASI
  async showAlert(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK'],
      cssClass: 'idleland-alert'
    });

    await alert.present();
    await alert.onDidDismiss();
  }

}
