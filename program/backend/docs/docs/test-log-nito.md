# Catatan Hasil Uji — Appointments (Nito)

## Uji Balapan N31 (`node docs/scripts/race-test.mjs`)
| Index | Status | Hasil |
| --- | --- | --- |
| 0 | | |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

## Uji Manual N27 & N29
- `POST /api/appointments` (sukses, `queueNumber: 1`, `pending`):
- `POST /api/appointments` (slot sama -> `409`):
- `POST /api/appointments` (slot berikutnya, `queueNumber: 2`):
- `GET /api/appointments/:code`:
- `PATCH /api/appointments/:code/cancel` (HP cocok -> `cancelled`):
- `PATCH /api/appointments/:code/cancel` (HP salah -> `403`):
- `PATCH /api/appointments/:code/cancel` (batalkan lagi -> `400`):
