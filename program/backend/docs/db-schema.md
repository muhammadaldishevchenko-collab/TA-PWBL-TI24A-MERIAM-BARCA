# Skema & Keamanan Transaksi Appointments

## Mengapa tidak bisa double booking
- **Kunci baris jadwal**: `createOnce` membuka transaksi PostgreSQL dan mengunci baris `schedules` memakai `pessimistic_write`, sehingga request bersamaan untuk jadwal yang sama mengantre berurutan.
- **Hitungan kuota**: pengecekan booking aktif (`status != 'cancelled'`) dan penentuan `queueNumber` (`MAX + 1`) membaca data terbaru di dalam transaksi.
- **Unique index `uq_active_slot`**: menjadi jaring pengaman terakhir di database jika terjadi benturan slot aktif; jika terpicu (`23505`), service mengembalikan `409 Conflict`.
