# Log Pengujian Modul MCU & Artikel — Nito

- **Tanggal Uji:** 2026-12-17
- **Base URL:** `http://localhost:4000/api`
- **File Skenario HTTP:** `docs/http/nito-mcu.http`, `docs/http/nito-articles.http`

---

## Ringkasan Skenario Uji MCU

| No | Skenario | Endpoint | Status Ekspektasi | Status Aktual | Catatan |
|---|---|---|---|---|---|
| 1 | Daftar paket MCU aktif | `GET /mcu` | `200 OK` | `PASS` | Mengembalikan daftar paket aktif |
| 2 | Cari paket MCU (`search`) | `GET /mcu?search=...` | `200 OK` | `Pending` | Filter nama paket berdasarkan keyword |
| 3 | Detail paket MCU by slug | `GET /mcu/:slug` | `200 OK` / `404` | `Pending` | Cek slug paket yang ada & tidak ada |
| 4 | Buat booking MCU baru | `POST /mcu/bookings` | `201 Created` | `Pending` | Menggunakan tanggal masa depan & ID paket valid |
| 5 | Booking tanggal masa lalu | `POST /mcu/bookings` | `400 Bad Request` | `Pending` | Ditolak validasi tanggal masa lalu |
| 6 | Booking paket tidak ada | `POST /mcu/bookings` | `404 Not Found` | `Pending` | `mcuPackageId` tidak ditemukan / nonaktif |
| 7 | Cek booking by kode | `GET /mcu/bookings/:code` | `200 OK` | `Pending` | Termasuk relasi `mcuPackage` |
| 8 | Cek kode booking tidak ada | `GET /mcu/bookings/:code` | `404 Not Found` | `Pending` | Kode booking tidak ditemukan |

---

## Ringkasan Skenario Uji Artikel

| No | Skenario | Endpoint | Status Ekspektasi | Status Aktual | Catatan |
|---|---|---|---|---|---|
| 1 | Daftar semua artikel | `GET /articles` | `200 OK` | `Pending` | Mengembalikan daftar artikel dari DB |
| 2 | Cari artikel (`search`) | `GET /articles?search=...` | `200 OK` | `Pending` | Pencarian pada judul, excerpt, atau konten |
| 3 | Filter kategori (`category`) | `GET /articles?category=...` | `200 OK` | `Pending` | Filter berdasarkan kategori artikel |
| 4 | Detail artikel by slug | `GET /articles/:slug` | `200 OK` | `Pending` | Mengembalikan detail artikel sesuai slug |
| 5 | Detail slug tidak ada | `GET /articles/:slug` | `404 Not Found` | `Pending` | Slug artikel tidak ditemukan |

---

## Catatan Tambahan
- Pastikan server NestJS berjalan (`npm run start:dev`) sebelum mengetes endpoint.
- Perbarui kolom **Status Aktual** sesuai hasil uji coba aktual.
