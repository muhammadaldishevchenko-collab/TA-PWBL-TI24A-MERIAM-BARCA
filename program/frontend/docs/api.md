# Dokumentasi Endpoint API RS Husada

Base URL: `http://localhost:4000/api`

---

## 1. Modul MCU (`/mcu`)

### `GET /mcu`
Mengambil daftar paket MCU aktif (diurutkan berdasarkan harga termurah).
- **Query Params (opsional):**
  - `search` (`string`): filter berdasarkan nama paket (`ILIKE`).
- **Contoh Respons (`200 OK`):**
```json
[
  {
    "id": 1,
    "slug": "paket-mcu-jantung",
    "name": "Paket MCU Jantung",
    "price": 750000,
    "isActive": true
  }
]
