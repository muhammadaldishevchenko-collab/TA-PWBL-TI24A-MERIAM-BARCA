export const DAY_NAMES = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

// 750000 -> "Rp 750.000"
export const formatRupiah = (n: number) => 'Rp ' + n.toLocaleString('id-ID');