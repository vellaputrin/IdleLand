
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { IonContent } from '@ionic/angular';

import { LandService, Land } from '../core/land.service';

interface AnalysisAlternative {
  nama: string;
  skor: number;
  alasan: string;
}

type AlternativeName =
  | 'Ruang Terbuka Hijau'
  | 'Pertanian Perkotaan'
  | 'Ruang Publik'
  | 'Fasilitas Umum'
  | 'Area Komersial';

@Component({
  selector: 'app-parameter-analisis',
  templateUrl: './parameter-analisis.page.html',
  styleUrls: ['./parameter-analisis.page.scss'],
  imports: [
    IonContent,
    CommonModule,
    FormsModule
  ],
})
export class ParameterAnalisisPage implements OnInit {
  land: Land | null = null;
  landId = '';

  isLoading = true;
  errorMessage = '';

  aksesibilitas = 'Mudah';
  penggunaanSekitar = 'Permukiman';
  drainase = 'Baik';
  lingkungan = 'Baik';

  hasilAnalisis: AnalysisAlternative[] = [];

  kesimpulan = '';
  pertimbangan = '';
  isAnalyzed = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private landService: LandService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.landId = this.route.snapshot.paramMap.get('id') || '';
    this.loadLand();
  }

  async loadLand() {
    if (!this.landId) {
      this.errorMessage = 'ID lahan tidak ditemukan.';
      this.isLoading = false;
      return;
    }

    try {
      const lands = await this.landService.getLands();

      this.land = lands.find(
        item => item.id === this.landId
      ) || null;

      if (!this.land) {
        this.errorMessage = 'Data lahan tidak ditemukan.';
      }
    } catch (error) {
      console.error('Gagal memuat data lahan:', error);
      this.errorMessage = 'Data lahan gagal dimuat.';
    } finally {
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  }

  hitungAnalisis() {
    if (!this.land) {
      this.errorMessage = 'Data lahan belum tersedia.';
      return;
    }

    this.errorMessage = '';

    const alternatif: AnalysisAlternative[] = [
      { nama: 'Ruang Terbuka Hijau', skor: 0, alasan: '' },
      { nama: 'Pertanian Perkotaan', skor: 0, alasan: '' },
      { nama: 'Ruang Publik', skor: 0, alasan: '' },
      { nama: 'Fasilitas Umum', skor: 0, alasan: '' },
      { nama: 'Area Komersial', skor: 0, alasan: '' }
    ];

    const tambahSkor = (
      nama: AlternativeName,
      skor: number,
      alasan: string
    ) => {
      const item = alternatif.find(a => a.nama === nama);

      if (item) {
        item.skor += skor;
        item.alasan += alasan + ' ';
      }
    };

    // 1. Aksesibilitas
    if (this.aksesibilitas === 'Mudah') {
      tambahSkor('Area Komersial', 3, 'Akses mudah mendukung aktivitas komersial.');
      tambahSkor('Fasilitas Umum', 2, 'Lokasi mudah dijangkau masyarakat.');
      tambahSkor('Ruang Publik', 2, 'Akses mendukung kegiatan publik.');
      tambahSkor('Pertanian Perkotaan', 1, 'Akses memudahkan kegiatan pertanian.');
    } else if (this.aksesibilitas === 'Sedang') {
      tambahSkor('Ruang Terbuka Hijau', 2, 'Akses cukup mendukung pengembangan ruang hijau.');
      tambahSkor('Pertanian Perkotaan', 2, 'Akses masih memungkinkan kegiatan pertanian.');
      tambahSkor('Ruang Publik', 1, 'Akses masih memungkinkan kegiatan publik.');
      tambahSkor('Area Komersial', 1, 'Aktivitas komersial masih dapat dipertimbangkan.');
    } else {
      tambahSkor('Ruang Terbuka Hijau', 2, 'Ruang hijau dapat dipertimbangkan pada lokasi dengan akses terbatas.');
      tambahSkor('Pertanian Perkotaan', 1, 'Pertanian dapat dilakukan dengan akses terbatas.');
      tambahSkor('Area Komersial', -2, 'Akses sulit menjadi kendala aktivitas komersial.');
      tambahSkor('Fasilitas Umum', -1, 'Akses terbatas dapat mengurangi jangkauan fasilitas.');
      tambahSkor('Ruang Publik', -1, 'Akses perlu diperhatikan untuk kegiatan publik.');
    }

    // 2. Penggunaan lahan sekitar
    switch (this.penggunaanSekitar) {
      case 'Permukiman':
        tambahSkor('Fasilitas Umum', 3, 'Fasilitas umum dapat memenuhi kebutuhan warga.');
        tambahSkor('Ruang Publik', 3, 'Ruang publik mendukung aktivitas masyarakat.');
        tambahSkor('Ruang Terbuka Hijau', 2, 'Ruang hijau meningkatkan kualitas lingkungan permukiman.');
        tambahSkor('Area Komersial', 1, 'Kegiatan komersial dapat mendukung kebutuhan warga.');
        tambahSkor('Pertanian Perkotaan', 1, 'Pertanian dapat menjadi kegiatan produktif di kawasan permukiman.');
        break;

      case 'Pertanian':
        tambahSkor('Pertanian Perkotaan', 4, 'Lingkungan sekitar mendukung kegiatan pertanian.');
        tambahSkor('Ruang Terbuka Hijau', 2, 'Ruang hijau sesuai dengan karakter kawasan.');
        tambahSkor('Ruang Publik', 1, 'Ruang publik dapat menjadi pelengkap kawasan.');
        break;

      case 'Perdagangan':
        tambahSkor('Area Komersial', 4, 'Kawasan perdagangan mendukung pengembangan kegiatan komersial.');
        tambahSkor('Ruang Publik', 2, 'Ruang publik dapat melengkapi aktivitas perdagangan.');
        tambahSkor('Fasilitas Umum', 1, 'Fasilitas umum dapat mendukung aktivitas kawasan.');
        break;

      case 'Fasilitas Umum':
        tambahSkor('Fasilitas Umum', 4, 'Fasilitas umum dapat melengkapi fungsi kawasan.');
        tambahSkor('Ruang Publik', 3, 'Ruang publik mendukung aktivitas di sekitar fasilitas.');
        tambahSkor('Area Komersial', 1, 'Kegiatan komersial dapat menjadi fungsi pendukung.');
        tambahSkor('Ruang Terbuka Hijau', 1, 'Ruang hijau dapat melengkapi fasilitas sekitar.');
        break;

      case 'Lahan Terbuka':
        tambahSkor('Ruang Terbuka Hijau', 3, 'Karakter kawasan mendukung ruang terbuka hijau.');
        tambahSkor('Pertanian Perkotaan', 3, 'Lahan terbuka berpotensi mendukung kegiatan pertanian.');
        tambahSkor('Ruang Publik', 1, 'Lahan dapat dipertimbangkan untuk ruang publik.');
        break;
    }

    // 3. Kondisi drainase
    if (this.drainase === 'Baik') {
      tambahSkor('Pertanian Perkotaan', 3, 'Drainase baik mendukung kegiatan budidaya.');
      tambahSkor('Ruang Terbuka Hijau', 2, 'Drainase mendukung pertumbuhan vegetasi.');
      tambahSkor('Ruang Publik', 1, 'Drainase mendukung kenyamanan ruang publik.');
      tambahSkor('Fasilitas Umum', 1, 'Drainase mendukung pengembangan fasilitas.');
      tambahSkor('Area Komersial', 1, 'Drainase mendukung pemanfaatan kawasan.');
    } else if (this.drainase === 'Sedang') {
      tambahSkor('Ruang Terbuka Hijau', 2, 'Pengembangan vegetasi masih dapat dipertimbangkan.');
      tambahSkor('Pertanian Perkotaan', 1, 'Kegiatan pertanian memerlukan pengelolaan drainase.');
      tambahSkor('Ruang Publik', 1, 'Drainase perlu diperhatikan dalam pengembangan ruang publik.');
    } else {
      tambahSkor('Ruang Terbuka Hijau', 2, 'Ruang hijau dapat membantu pengelolaan air dengan perbaikan drainase.');
      tambahSkor('Pertanian Perkotaan', -3, 'Drainase buruk menjadi kendala kegiatan budidaya.');
      tambahSkor('Fasilitas Umum', -1, 'Drainase perlu diperbaiki sebelum pengembangan fasilitas.');
      tambahSkor('Area Komersial', -1, 'Drainase buruk dapat menghambat pemanfaatan kawasan.');
      tambahSkor('Ruang Publik', -1, 'Genangan dapat mengurangi kenyamanan ruang publik.');
    }

    // 4. Kondisi lingkungan
    if (this.lingkungan === 'Baik') {
      tambahSkor('Ruang Terbuka Hijau', 2, 'Lingkungan mendukung pengembangan ruang hijau.');
      tambahSkor('Ruang Publik', 2, 'Kondisi lingkungan mendukung aktivitas masyarakat.');
      tambahSkor('Pertanian Perkotaan', 1, 'Lingkungan mendukung kegiatan pertanian.');
      tambahSkor('Fasilitas Umum', 1, 'Lingkungan mendukung pemanfaatan fasilitas.');
      tambahSkor('Area Komersial', 1, 'Lingkungan mendukung aktivitas kawasan.');
    } else if (this.lingkungan === 'Sedang') {
      tambahSkor('Ruang Terbuka Hijau', 2, 'Ruang hijau dapat membantu meningkatkan kualitas lingkungan.');
      tambahSkor('Ruang Publik', 1, 'Ruang publik dapat dikembangkan dengan penataan lingkungan.');
      tambahSkor('Pertanian Perkotaan', 1, 'Pertanian dapat dipertimbangkan dengan pengelolaan lingkungan.');
    } else {
      tambahSkor('Ruang Terbuka Hijau', 3, 'Ruang hijau dapat menjadi alternatif perbaikan kualitas lingkungan.');
      tambahSkor('Pertanian Perkotaan', -1, 'Kondisi lingkungan perlu diperbaiki sebelum kegiatan budidaya.');
      tambahSkor('Fasilitas Umum', -1, 'Kondisi lingkungan perlu diperhatikan sebelum pengembangan fasilitas.');
      tambahSkor('Area Komersial', -1, 'Kondisi lingkungan dapat menjadi kendala aktivitas komersial.');
    }

    // 5. Luas lahan
    const luas = Number(this.land.area) || 0;

    if (luas >= 2000) {
      tambahSkor('Ruang Terbuka Hijau', 3, 'Luas lahan mendukung pengembangan ruang hijau lebih luas.');
      tambahSkor('Pertanian Perkotaan', 3, 'Luas lahan mendukung kegiatan pertanian perkotaan.');
      tambahSkor('Ruang Publik', 2, 'Luas lahan memungkinkan ruang publik dengan skala lebih besar.');
      tambahSkor('Fasilitas Umum', 2, 'Luas lahan dapat mendukung pengembangan fasilitas.');
      tambahSkor('Area Komersial', 2, 'Luas lahan dapat mendukung kegiatan komersial.');
    } else if (luas >= 500) {
      tambahSkor('Ruang Terbuka Hijau', 2, 'Luas lahan dapat dimanfaatkan untuk ruang hijau lingkungan.');
      tambahSkor('Pertanian Perkotaan', 2, 'Luas lahan cukup untuk kegiatan pertanian skala terbatas.');
      tambahSkor('Ruang Publik', 2, 'Luas lahan dapat mendukung ruang publik skala lingkungan.');
      tambahSkor('Fasilitas Umum', 2, 'Luas lahan dapat dipertimbangkan untuk fasilitas skala lingkungan.');
      tambahSkor('Area Komersial', 2, 'Luas lahan dapat dipertimbangkan untuk kegiatan komersial skala kecil.');
    } else {
      tambahSkor('Ruang Terbuka Hijau', 1, 'Luas lahan dapat dimanfaatkan sebagai ruang hijau skala kecil.');
      tambahSkor('Ruang Publik', 1, 'Luas lahan dapat dipertimbangkan untuk ruang publik sederhana.');
      tambahSkor('Area Komersial', 1, 'Kegiatan komersial skala kecil dapat dipertimbangkan.');
      tambahSkor('Pertanian Perkotaan', 0, 'Kegiatan pertanian perlu menyesuaikan keterbatasan luas lahan.');
      tambahSkor('Fasilitas Umum', 0, 'Pengembangan fasilitas perlu menyesuaikan luas lahan.');
    }

    // 6. Kondisi fisik lahan
    switch (this.land.condition) {
      case 'Kosong':
        tambahSkor('Ruang Terbuka Hijau', 1, 'Lahan kosong dapat dikembangkan menjadi ruang hijau.');
        tambahSkor('Pertanian Perkotaan', 1, 'Lahan kosong dapat dipertimbangkan untuk kegiatan pertanian.');
        tambahSkor('Ruang Publik', 1, 'Lahan kosong dapat ditata menjadi ruang publik.');
        tambahSkor('Fasilitas Umum', 1, 'Lahan kosong dapat dipertimbangkan untuk fasilitas.');
        tambahSkor('Area Komersial', 1, 'Lahan kosong dapat dipertimbangkan untuk kegiatan komersial.');
        break;

      case 'Tidak Terawat':
        tambahSkor('Ruang Terbuka Hijau', 2, 'Penataan lahan dapat meningkatkan kualitas ruang hijau.');
        tambahSkor('Ruang Publik', 1, 'Lahan dapat ditata kembali menjadi ruang publik.');
        tambahSkor('Pertanian Perkotaan', 1, 'Lahan dapat dibersihkan dan dimanfaatkan untuk pertanian.');
        tambahSkor('Fasilitas Umum', -1, 'Lahan memerlukan penataan sebelum pembangunan fasilitas.');
        tambahSkor('Area Komersial', -1, 'Lahan memerlukan perbaikan sebelum kegiatan komersial.');
        break;

      case 'Vegetasi Liar':
        tambahSkor('Ruang Terbuka Hijau', 2, 'Vegetasi yang ada dapat menjadi dasar pengembangan ruang hijau.');
        tambahSkor('Pertanian Perkotaan', 2, 'Lahan dapat ditata untuk mendukung kegiatan budidaya.');
        tambahSkor('Ruang Publik', 1, 'Vegetasi dapat dipertahankan sebagai bagian dari ruang publik.');
        break;

      case 'Bangunan Terbengkalai':
        tambahSkor('Area Komersial', 2, 'Bangunan dapat dipertimbangkan untuk pemanfaatan kembali setelah evaluasi.');
        tambahSkor('Fasilitas Umum', 1, 'Bangunan dapat dipertimbangkan untuk fungsi fasilitas setelah pemeriksaan.');
        tambahSkor('Ruang Publik', 1, 'Area dapat dipertimbangkan untuk penataan ruang publik.');
        tambahSkor('Ruang Terbuka Hijau', 1, 'Ruang hijau dapat dipertimbangkan melalui penataan atau pembongkaran yang sesuai.');
        break;

      default:
        tambahSkor('Ruang Terbuka Hijau', 1, 'Penataan kondisi lahan dapat mendukung pengembangan ruang hijau.');
        tambahSkor('Ruang Publik', 1, 'Pemanfaatan perlu disesuaikan dengan kondisi fisik lahan.');
        break;
    }

    // Mengurutkan alternatif berdasarkan skor
    const hasilUrut = [...alternatif].sort((a, b) => {
      if (b.skor !== a.skor) {
        return b.skor - a.skor;
      }

      return a.nama.localeCompare(b.nama);
    });

    const skorTertinggi = Math.max(
      ...hasilUrut.map(item => item.skor),
      1
    );

    this.hasilAnalisis = hasilUrut.slice(0, 3).map(item => ({
      nama: item.nama,
      skor: Math.max(
        0,
        Math.round((item.skor / skorTertinggi) * 100)
      ),
      alasan: item.alasan.trim() ||
        'Alternatif ini dapat dipertimbangkan berdasarkan karakteristik lahan.'
    }));

    const rekomendasiUtama = hasilUrut[0];

    this.kesimpulan =
      `Berdasarkan penilaian enam parameter, yaitu aksesibilitas, ` +
      `penggunaan lahan sekitar, drainase, kondisi lingkungan, luas, ` +
      `dan kondisi fisik lahan, ${rekomendasiUtama.nama} menjadi ` +
      `alternatif dengan skor tertinggi untuk lahan ${this.land.name}.`;

    const catatan: string[] = [];

    if (this.drainase === 'Buruk') {
      catatan.push('Drainase perlu diperbaiki untuk mengurangi risiko genangan.');
    }

    if (this.aksesibilitas === 'Sulit') {
      catatan.push('Akses menuju lokasi perlu diperhatikan.');
    }

    if (this.lingkungan === 'Buruk') {
      catatan.push('Kondisi lingkungan memerlukan penanganan sebelum pengembangan.');
    }

    if (
      this.land.condition === 'Tidak Terawat' ||
      this.land.condition === 'Vegetasi Liar'
    ) {
      catatan.push('Lahan memerlukan penataan atau pembersihan terlebih dahulu.');
    }

    if (this.land.condition === 'Bangunan Terbengkalai') {
      catatan.push('Kondisi dan kelayakan bangunan perlu diperiksa sebelum digunakan kembali.');
    }

    this.pertimbangan = catatan.length > 0
      ? catatan.join(' ')
      : 'Pemanfaatan lahan tetap perlu mempertimbangkan kondisi aktual, kebutuhan masyarakat, dan kesesuaian tata ruang.';

    this.isAnalyzed = true;
    this.cdr.detectChanges();
  }

  historyBack() {
    this.router.navigate(['/analisis-potensi']);
  }
}
