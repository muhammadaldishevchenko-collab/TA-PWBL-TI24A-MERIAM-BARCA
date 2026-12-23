# Kontrak API Booking (Minggu 2)

| Method | Alamat | Isi | Hasil |
| :--- | :--- | :--- | :--- |
| GET | /api/appointments/availability?scheduleId=1&date=2027-01-04 | cek slot | daftar slot + sisa kuota |
| POST | /api/appointments | scheduleId, appointmentDate, slotTime, patientName, patientPhone, complaint? | data booking (kode HSD-2026-XXXX, nomor antrean) |
| GET | /api/appointments/:code | - | detail booking + dokter + poli |
| PATCH | /api/appointments/:code/cancel | patientPhone | booking menjadi cancelled |
