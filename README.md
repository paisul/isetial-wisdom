# iSetial Wisdom

Aplikasi mobile Bantuan Sosial berbasis peta — menghubungkan **sponsor** (donatur dana), **relawan** (input data & penyaluran bantuan di lapangan), dan **admin** (pengelola platform) dalam satu sistem.

## Fitur Utama

- **Peta & Titik Bantuan** — menampilkan lokasi titik bantuan di peta beserta status dan stok bantuan (`react-native-maps`).
- **Admin** — kelola pengguna (admin/sponsor/relawan), kelola titik bantuan, dan dashboard statistik.
- **Sponsor** — deposit dana (transfer bank/e-wallet/tunai) dan melihat riwayat donasi.
- **Relawan** — input data penerima bantuan dan menandai bantuan sebagai tersalur.

## Tech Stack

- [Expo](https://expo.dev) (React Native) + TypeScript
- [React Navigation](https://reactnavigation.org) (bottom tabs per role + auth stack)
- [react-native-maps](https://github.com/react-native-maps/react-native-maps) untuk peta titik bantuan
- Axios untuk komunikasi ke REST API backend

## Struktur Proyek

```
src/
  navigation/     # RootNavigator + navigator per role (Admin/Sponsor/Relawan)
  screens/
    auth/         # Login, Register
    admin/        # Dashboard, kelola pengguna, kelola titik bantuan
    sponsor/      # Dashboard, deposit dana, riwayat donasi
    relawan/      # Dashboard, input data bantuan, salur bantuan
    shared/       # Peta, profil (dipakai semua role)
  components/     # Komponen UI reusable (mis. AidPointMarker)
  context/        # AuthContext (state login & role)
  services/       # Layer API (auth, aid point, donation, distribution)
  types/          # Tipe data TypeScript (User, AidPoint, Deposit, Distribution)
```

## Menjalankan Proyek

Butuh Node.js 18+ dan npm.

```bash
npm install
npm start
```

Lalu scan QR code dengan aplikasi Expo Go, atau tekan `a`/`i` untuk membuka emulator Android/iOS.

### Konfigurasi yang perlu disesuaikan

1. **Backend API** — set `EXPO_PUBLIC_API_URL` di file `.env` mengarah ke REST API backend (lihat [src/services/api.ts](src/services/api.ts)). Saat ini semua service (`authService`, `aidPointService`, `donationService`, `distributionService`) memanggil endpoint REST placeholder yang perlu diimplementasikan di backend.
2. **Google Maps API Key** — isi `googleMapsApiKey` (iOS) dan `android.config.googleMaps.apiKey` (Android) di [app.json](app.json).

## Roadmap Berikutnya

- Implementasi backend REST API (auth, aid points, deposits, distributions).
- Autentikasi persisten (simpan token, refresh token).
- Notifikasi push untuk relawan saat ada bantuan baru dijadwalkan.
- Verifikasi deposit sponsor oleh admin.
- Upload foto bukti penyaluran bantuan oleh relawan.
