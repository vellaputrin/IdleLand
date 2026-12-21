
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

    const alternatif = [
      {
        nama: 'Ruang Terbuka Hijau',
        skor: 0,
        alasan: ''
      },
      {
        nama: 'Pertanian Perkotaan',
        skor: 0,
        alasan: ''
      },
      {
        nama: 'Ruang Publik',
        skor: 0,
        alasan: ''
      },
      {
        nama: 'Fasilitas Umum',
        skor: 0,
        alasan: ''
      },
      {
        nama: 'Area Komersial',
        skor: 0,
        alasan: ''
      }
    ];

    const tambahSkor = (
      nama: string,
      skor: number,
      alasan: string
    ) => {
      const item = alternatif.find(
        alternatif => alternatif.nama === nama
      );

      if (item) {
        item.skor += skor;
        item.alasan += alasan + ' ';
      }
    };

    // Penilaian aksesibilitas
    if (this.aksesibilitas === 'Mudah') {
      tambahSkor(
        'Area Komersial',
        3,
        'Akses menuju lokasi relatif mudah.'
      );

      tambahSkor(
        'Fasilitas Umum',
        2,
        'Lokasi mudah dijangkau masyarakat.'
      );

      tambahSkor(
        'Ruang Publik',
        2,
        'Aksesibilitas mendukung kegiatan publik.'
      );
    } else if (this.aksesibilitas === 'Sedang') {
      tambahSkor(
        'Ruang Terbuka Hijau',
        2,
        'Aksesibilitas masih memungkinkan pengembangan ruang terbuka.'
      );

      tambahSkor(
        'Pertanian Perkotaan',
        2,
        'Akses lokasi cukup mendukung kegiatan pertanian.'
      );
    } else {
      tambahSkor(
        'Ruang Terbuka Hijau',
        2,
        'Pemanfaatan ruang terbuka relatif tidak membutuhkan intensitas akses tinggi.'
      );

      tambahSkor(
        'Pertanian Perkotaan',
        2,
        'Kegiatan pertanian dapat dipertimbangkan pada lokasi dengan akses terbatas.'
      );
    }

    // Penilaian penggunaan lahan sekitar
    switch (this.penggunaanSekitar) {
      case 'Permukiman':
        tambahSkor(
          'Fasilitas Umum',
          3,
          'Lingkungan permukiman membutuhkan fasilitas pendukung.'
        );

        tambahSkor(
          'Ruang Publik',
          3,
          'Ruang publik dapat mendukung aktivitas warga sekitar.'
        );

        tambahSkor(
          'Ruang Terbuka Hijau',
          2,
          'Ruang hijau dapat meningkatkan kualitas lingkungan permukiman.'
        );
        break;

      case 'Pertanian':
        tambahSkor(
          'Pertanian Perkotaan',
          3,
          'Karakter penggunaan lahan sekitar mendukung kegiatan pertanian.'
        );

        tambahSkor(
          'Ruang Terbuka Hijau',
          2,
          'Ruang hijau sesuai dengan lingkungan yang didominasi pertanian.'
        );
        break;

      case 'Perdagangan':
        tambahSkor(
          'Area Komersial',
          3,
          'Lingkungan perdagangan berpotensi mendukung kegiatan komersial.'
        );

        tambahSkor(
          'Ruang Publik',
          2,
          'Ruang publik dapat melengkapi aktivitas kawasan perdagangan.'
        );
        break;

      case 'Fasilitas Umum':
        tambahSkor(
          'Fasilitas Umum',
          3,
          'Pengembangan fasilitas dapat mendukung fungsi kawasan sekitar.'
        );

        tambahSkor(
          'Ruang Publik',
          2,
          'Ruang publik dapat melengkapi fasilitas di lingkungan sekitar.'
        );
        break;

      case 'Lahan Terbuka':
        tambahSkor(
          'Ruang Terbuka Hijau',
          3,
          'Penggunaan lahan sekitar mendukung pengembangan ruang terbuka.'
        );

        tambahSkor(
          'Pertanian Perkotaan',
          2,
          'Lahan terbuka berpotensi dimanfaatkan untuk kegiatan pertanian.'
        );
        break;
    }

    // Penilaian kondisi drainase
    if (this.drainase === 'Baik') {
      tambahSkor(
        'Pertanian Perkotaan',
        2,
        'Kondisi drainase mendukung kegiatan budidaya.'
      );

      tambahSkor(
        'Ruang Terbuka Hijau',
        2,
        'Drainase baik mendukung pengembangan vegetasi.'
      );
    } else if (this.drainase === 'Sedang') {
      tambahSkor(
        'Ruang Terbuka Hijau',
        1,
        'Kondisi drainase masih memungkinkan pengembangan ruang hijau.'
      );

      tambahSkor(
        'Ruang Publik',
        1,
        'Drainase perlu diperhatikan dalam pengembangan ruang publik.'
      );
    } else {
      tambahSkor(
        'Ruang Terbuka Hijau',
        2,
        'Ruang hijau dapat dipertimbangkan dengan memperhatikan perbaikan drainase.'
      );

      tambahSkor(
        'Pertanian Perkotaan',
        -2,
        'Drainase yang buruk menjadi kendala untuk kegiatan budidaya.'
      );

      tambahSkor(
        'Fasilitas Umum',
        -1,
        'Kondisi drainase perlu diperbaiki sebelum pengembangan fasilitas.'
      );
    }

    // Penilaian kondisi lingkungan
    if (this.lingkungan === 'Baik') {
      tambahSkor(
        'Ruang Terbuka Hijau',
        3,
        'Kondisi lingkungan mendukung pengembangan ruang hijau.'
      );

      tambahSkor(
        'Ruang Publik',
        2,
        'Lingkungan sekitar mendukung aktivitas publik.'
      );
    } else if (this.lingkungan === 'Sedang') {
      tambahSkor(
        'Ruang Terbuka Hijau',
        2,
        'Pengembangan ruang hijau dapat membantu meningkatkan kualitas lingkungan.'
      );
    } else {
      tambahSkor(
        'Ruang Terbuka Hijau',
        3,
        'Pengembangan ruang hijau dapat menjadi alternatif perbaikan lingkungan.'
      );

      tambahSkor(
        'Pertanian Perkotaan',
        1,
        'Pemanfaatan vegetasi dapat dipertimbangkan untuk mendukung kualitas lingkungan.'
      );
    }

    // Penilaian luas lahan
    if (this.land.area >= 2000) {
      tambahSkor(
        'Ruang Terbuka Hijau',
        2,
        'Luas lahan relatif mendukung pengembangan ruang hijau.'
      );

      tambahSkor(
        'Pertanian Perkotaan',
        2,
        'Luas lahan relatif mendukung kegiatan pertanian perkotaan.'
      );
    } else if (this.land.area >= 500) {
      tambahSkor(
        'Fasilitas Umum',
        2,
        'Luas lahan dapat dipertimbangkan untuk pengembangan fasilitas.'
      );

      tambahSkor(
        'Area Komersial',
        2,
        'Luas lahan dapat dipertimbangkan untuk pemanfaatan komersial.'
      );
    } else {
      tambahSkor(
        'Ruang Terbuka Hijau',
        2,
        'Luas lahan dapat dipertimbangkan untuk ruang hijau skala kecil.'
      );

      tambahSkor(
        'Pertanian Perkotaan',
        1,
        'Pertanian perkotaan dapat dipertimbangkan pada lahan terbatas.'
      );
    }

    // Mengurutkan hasil berdasarkan skor
    const hasilUrut = [...alternatif].sort(
      (a, b) => b.skor - a.skor
    );

    const skorTertinggi = Math.max(
      ...hasilUrut.map(item => item.skor),
      1
    );

    this.hasilAnalisis = hasilUrut
      .slice(0, 3)
      .map(item => ({
        nama: item.nama,
        skor: Math.max(
          0,
          Math.round((item.skor / skorTertinggi) * 100)
        ),
        alasan: item.alasan.trim() ||
          'Alternatif ini dapat dipertimbangkan berdasarkan karakteristik lahan.'
      }));

    const rekomendasiUtama = hasilUrut[0].nama;

    this.kesimpulan =
      `Berdasarkan parameter aksesibilitas, penggunaan lahan sekitar, ` +
      `kondisi drainase, kondisi lingkungan, dan luas lahan, ` +
      `${rekomendasiUtama} menjadi alternatif pemanfaatan dengan ` +
      `skor tertinggi untuk lahan ${this.land.name}.`;

    this.pertimbangan =
      this.drainase === 'Buruk'
        ? 'Kondisi drainase perlu diperbaiki atau diperhatikan sebelum lahan dimanfaatkan lebih lanjut.'
        : this.aksesibilitas === 'Sulit'
          ? 'Keterbatasan aksesibilitas perlu menjadi pertimbangan dalam menentukan bentuk pemanfaatan lahan.'
          : this.lingkungan === 'Buruk'
            ? 'Kondisi lingkungan perlu diperhatikan agar pemanfaatan lahan dapat sekaligus mendukung perbaikan kualitas lingkungan.'
            : 'Pemanfaatan lahan tetap perlu mempertimbangkan kondisi aktual dan kebutuhan masyarakat sekitar.';

    this.isAnalyzed = true;
    this.cdr.detectChanges();
  }

  historyBack() {
    this.router.navigate(['/analisis-potensi']);
  }
}
