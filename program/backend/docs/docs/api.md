# API Appointments

## Endpoints

1. `GET /api/appointments/availability?scheduleId=<id>&date=<YYYY-MM-DD>`
   - Query: `scheduleId` (angka), `date` (`YYYY-MM-DD`).
   - Sukses (`200`): mengembalikan `scheduleId`, `date`, `startTime`, `endTime`, `quota`, `booked`, `remaining`, dan daftar `slots` (`time`, `available`).

2. `POST /api/appointments`
   - Body: `scheduleId`, `appointmentDate`, `slotTime`, `patientName`, `patientPhone`, `complaint?`.
   - Sukses (`201`): membuat booking baru dengan `bookingCode` (`HSD-...`), `queueNumber`, dan `status: "pending"`.

3. `GET /api/appointments/:code`
   - Param: `code` (kode booking).
   - Sukses (`200`): mengembalikan detail booking beserta relasi `doctor.specialty` dan `schedule`.

4. `PATCH /api/appointments/:code/cancel`
   - Param: `code` (kode booking).
   - Body: `patientPhone`.
   - Sukses (`200`): mengubah status booking menjadi `cancelled`.

## Daftar Error
- `400 Bad Request`: tanggal/format tidak valid, hari tidak sesuai jadwal praktik, slot sudah lewat, atau status tidak bisa dibatalkan.
- `403 Forbidden`: nomor HP tidak cocok dengan data booking.
- `404 Not Found`: jadwal praktik, dokter aktif, atau kode booking tidak ditemukan.
- `409 Conflict`: kuota praktik penuh atau slot sudah dipesan (`uq_active_slot`).
