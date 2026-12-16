import axios, { AxiosError } from 'axios';

// Error dengan pesan yang sudah ramah pengguna
export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.status = status;
  }
}

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, // http://localhost:4000/api
  timeout: 10000,
});

api.interceptors.response.use(
  // Sukses: backend membungkus { success: true, data }, kita ambil isi "data"-nya
  (res) => {
    if (res.data && res.data.success === true) res.data = res.data.data;
    return res;
  },
  // Gagal: ubah jadi ApiError dengan pesan yang mudah dipahami
  (error: AxiosError<{ message?: string | string[] }>) => {
    const raw = error.response?.data?.message;
    let message: string;
    if (Array.isArray(raw)) message = raw.join(', ');   // pesan validasi DTO
    else if (raw) message = raw;                         // pesan dari service
    else if (error.code === 'ECONNABORTED') message = 'Server terlalu lama merespons';
    else if (!error.response) message = 'Tidak dapat terhubung ke server';
    else message = 'Terjadi kesalahan';
    return Promise.reject(new ApiError(message, error.response?.status));
  },
);