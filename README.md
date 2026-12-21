# IdleLand

![Banner IdleLand](screenshots/banner.png)

**IdleLand** merupakan aplikasi WebGIS untuk memetakan persebaran lahan
yang terindikasi tidak termanfaatkan serta memberikan gambaran
alternatif potensi pemanfaatannya berdasarkan karakteristik lahan dan
kondisi lingkungan sekitar.

Aplikasi ini dikembangkan sebagai proyek responsi Praktikum Pembangunan
Geospasial Berbasis Layanan (PGPBL). IdleLand mengintegrasikan
pengelolaan data lahan, visualisasi lokasi berbasis peta, dan analisis
potensi pemanfaatan lahan dalam satu aplikasi berbasis web.

------------------------------------------------------------------------

## Daftar Isi

-   [Deskripsi Produk](#deskripsi-produk)
-   [Fitur Aplikasi](#fitur-aplikasi)
-   [Komponen Pembangun Produk](#komponen-pembangun-produk)
-   [Struktur Data dan Keamanan](#struktur-data-dan-keamanan)
-   [Metode Analisis Potensi](#metode-analisis-potensi)
-   [Sumber Data dan Layanan
    Eksternal](#sumber-data-dan-layanan-eksternal)
-   [Tangkapan Layar](#tangkapan-layar)
-   [Cara Menjalankan Aplikasi](#cara-menjalankan-aplikasi)
-   [Identitas Pengembang](#identitas-pengembang)
-   [Repository](#repository)
-   [Website Aplikasi](#website-aplikasi)

------------------------------------------------------------------------

## Deskripsi Produk

Lahan yang tidak dimanfaatkan secara optimal dapat ditemukan di kawasan
perkotaan dengan karakteristik dan kondisi yang beragam. Informasi
mengenai lokasi, luas, kondisi fisik, serta lingkungan sekitar dapat
menjadi bahan pertimbangan awal untuk menentukan alternatif
pemanfaatannya.

IdleLand dikembangkan untuk membantu pengguna mendokumentasikan data
lahan dan melihat persebarannya secara spasial. Selain itu, aplikasi
menyediakan fitur analisis potensi yang menghasilkan urutan alternatif
pemanfaatan berdasarkan sejumlah parameter yang diisi pengguna.

Hasil analisis pada IdleLand bersifat **indikatif dan simulatif**,
sehingga dapat digunakan sebagai bahan eksplorasi awal. Hasil tersebut
bukan penetapan status hukum tanah terlantar maupun rekomendasi teknis
final untuk pelaksanaan pembangunan.

## Fitur Aplikasi

### A. Autentikasi Pengguna

IdleLand menyediakan fitur registrasi dan login agar pengguna dapat
mengakses aplikasi menggunakan akun masing-masing. Data lahan disimpan
berdasarkan identitas pengguna yang sedang masuk.

### B. Dashboard

Dashboard menjadi halaman utama setelah pengguna berhasil login. Halaman
ini menyajikan ringkasan informasi dan akses menuju fitur utama
IdleLand.

### C. Peta Persebaran Lahan

Fitur peta menampilkan lokasi data lahan yang telah dimasukkan pengguna
dalam bentuk titik pada peta interaktif. Informasi koordinat digunakan
untuk menunjukkan posisi masing-masing lahan sehingga persebarannya
dapat diamati secara spasial.

### D. Manajemen Data Lahan

Pengguna dapat mengelola informasi lahan melalui fitur tambah, lihat,
ubah, dan hapus data (*CRUD*). Informasi yang dicatat meliputi:

-   Nama atau identitas lahan.
-   Alamat atau keterangan lokasi.
-   Luas lahan.
-   Kondisi lahan.
-   Potensi pemanfaatan yang dipilih pengguna.
-   Deskripsi tambahan.
-   Koordinat lintang dan bujur.

### E. Detail Lahan

Fitur detail menyajikan informasi dari lahan yang dipilih secara lebih
lengkap, sehingga pengguna dapat memeriksa karakteristik dan keterangan
lahan yang telah tersimpan.

### F. Analisis Potensi Pemanfaatan Lahan

Fitur analisis digunakan untuk menghasilkan alternatif pemanfaatan lahan
berdasarkan parameter yang dimasukkan pengguna. Parameter yang digunakan
meliputi:

-   Aksesibilitas lokasi.
-   Penggunaan lahan di sekitar lokasi.
-   Kondisi drainase.
-   Kondisi lingkungan.
-   Luas dan kondisi lahan yang telah tersimpan pada data lahan.

Sistem mengolah parameter tersebut menggunakan pendekatan penilaian
berbasis aturan (*rule-based scoring*). Hasilnya berupa urutan
alternatif pemanfaatan beserta alasan dan pertimbangan yang perlu
diperhatikan.

Alternatif yang dapat muncul antara lain ruang terbuka hijau, pertanian
perkotaan, ruang publik, fasilitas umum, dan area komersial. Hasil
analisis merupakan simulasi pendukung pengambilan keputusan awal, bukan
hasil uji kesesuaian lahan yang tervalidasi.

------------------------------------------------------------------------

## Komponen Pembangun Produk

| Komponen | Teknologi dan versi di project | Fungsi |
| --- | --- | --- |
| Antarmuka | Ionic Framework, `@ionic/angular` 9 | Komponen UI yang nyaman di perangkat seluler. |
| Aplikasi web | Angular 22 dan TypeScript 6 | Halaman, routing, komponen, layanan, dan logika aplikasi. |
| Tampilan | HTML template Angular dan SCSS | Struktur halaman, warna, tipografi, dan tata letak responsif. |
| Peta interaktif | Leaflet 1.9 | Menampilkan peta, marker, dan popup lokasi lahan. |
| Peta dasar | OpenStreetMap | Menyediakan *tile* peta jalan. |
| Lokasi perangkat | Geolocation API | Mengambil koordinat lahan dari posisi perangkat. |
| Autentikasi | Firebase Authentication (Firebase SDK 13) | Registrasi, login, dan reset password. |
| Basis data | Firebase Realtime Database (Firebase SDK 13) | Menyimpan profil pengguna dan data lahan. |
| Ikon | Ionicons 8 | Ikon pada elemen antarmuka. |
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## Struktur Data dan Keamanan

IdleLand menggunakan **Firebase Realtime Database** untuk menyimpan data
lahan. Data dikelompokkan berdasarkan UID (*User ID*) dari akun yang
sedang login.

Struktur penyimpanan data lahan:

``` text
users/
└── {uid}/
    └── lands/
        └── {landId}/
            ├── name
            ├── address
            ├── area
            ├── condition
            ├── potential
            ├── description
            ├── latitude
            ├── longitude
            ├── createdAt
            └── updatedAt
```

Keterangan:

-   `{uid}` merupakan identitas unik pengguna dari Firebase
    Authentication.
-   `{landId}` merupakan identitas unik untuk setiap data lahan.
-   `latitude` dan `longitude` digunakan untuk menyimpan koordinat
    lokasi lahan.
-   `createdAt` dan `updatedAt` digunakan untuk mencatat waktu pembuatan
    dan perubahan data.

Aturan keamanan database membatasi akses baca dan tulis sehingga
pengguna yang telah terautentikasi hanya dapat mengakses data pada UID
miliknya sendiri.

------------------------------------------------------------------------

## Metode Analisis Potensi

Analisis potensi pemanfaatan lahan pada IdleLand menggunakan pendekatan
*rule-based scoring*. Setiap alternatif pemanfaatan memperoleh
penambahan atau pengurangan skor berdasarkan kondisi parameter yang
dipilih pengguna.

Tahapan analisis secara umum:

1.  Pengguna memilih salah satu data lahan yang telah tersimpan.
2.  Sistem mengambil informasi luas dan kondisi lahan dari basis data.
3.  Pengguna mengisi parameter aksesibilitas, penggunaan lahan sekitar,
    drainase, dan kondisi lingkungan.
4.  Sistem memberikan skor pada beberapa alternatif pemanfaatan
    berdasarkan aturan yang telah ditentukan.
5.  Alternatif diurutkan berdasarkan skor dan ditampilkan sebagai hasil
    analisis.

Hasil analisis menampilkan tiga alternatif dengan skor tertinggi, alasan
pendukung, serta pertimbangan yang perlu diperhatikan. Skor ditampilkan
dalam bentuk persentase relatif terhadap skor tertinggi pada proses
analisis tersebut.

**Catatan:** Metode ini merupakan simulasi berbasis aturan untuk
keperluan pengembangan dan demonstrasi aplikasi. Bobot dan aturan
penilaian belum dimaksudkan sebagai model ilmiah yang telah divalidasi.
Penentuan pemanfaatan lahan dalam kondisi nyata tetap memerlukan
verifikasi lapangan, kajian teknis, ketentuan tata ruang, dan
pertimbangan pihak terkait.

------------------------------------------------------------------------

## Sumber Data dan Layanan Eksternal

### A. Data Lahan

Data lahan yang ditampilkan pada aplikasi berasal dari input pengguna
melalui formulir pengelolaan data lahan. Informasi koordinat juga
dimasukkan sebagai bagian dari data yang digunakan untuk menampilkan
lokasi pada peta.

### B. Layanan Firebase

Firebase digunakan untuk mendukung autentikasi pengguna dan penyimpanan
data aplikasi melalui Firebase Realtime Database.

### C. Peta Dasar

Peta dasar ditampilkan melalui pustaka Leaflet. Jika menggunakan layanan
tile pihak ketiga, atribusi mengikuti ketentuan penyedia tile yang
digunakan pada implementasi aplikasi.

------------------------------------------------------------------------

## Tangkapan Layar

### A. Halaman Autentikasi

| Splash Screen | Login |
| :---: | :---: |
| <img src="screenshots/SplashScreen.png" alt="Splash Screen" width="250"> | <img src="screenshots/Halaman-Login.png" alt="Halaman Login" width="250"> |

### B. Dashboard

| Ringkasan Data | Jelajahi Fitur |
| :---: | :---: |
| <img src="screenshots/Dashboard.png" alt="Ringkasan data" width="250"> | <img src="screenshots/Dashboard2.png" alt="Menu fitur" width="250"> |

### C. Data Lahan dan Peta

| Data Lahan | Peta Interaktif |
| :---: | :---: |
| <img src="screenshots/Data-Lahan.png" alt="Data Lahan" width="250"> | <img src="screenshots/Peta-Interaktif.png" alt="Peta Interaktif" width="250"> |

### D. Analisis Potensi

| Daftar Analisis | Parameter Analisis | Hasil Analisis |
| :---: | :---: | :---: |
| <img src="screenshots/Analisis-Potensi-Lahan.png" alt="Analisis Potensi Lahan" width="250"> | <img src="screenshots/Parameter-Analisis.png" alt="Parameter Analisis" width="250"> | <img src="screenshots/Hasil-Analisis.png" alt="Hasil Analisis" width="250"> |

------------------------------------------------------------------------

## Identitas Pengembang

| Keterangan | Identitas |
| --- | --- |
| Nama | Vella Putri Nusantari |
| NIM | 24/545666/SV/25726 |
| Program Studi | Sistem Informasi Geografis |
| Universitas | Universitas Gadjah Mada |

------------------------------------------------------------------------

## Repository

Kode sumber aplikasi IdleLand dapat diakses melalui repository GitHub
berikut:

<https://github.com/vellaputrin/IdleLand>

------------------------------------------------------------------------

**Tautan aplikasi:** <https://idleland-jogja.web.app>

------------------------------------------------------------------------
