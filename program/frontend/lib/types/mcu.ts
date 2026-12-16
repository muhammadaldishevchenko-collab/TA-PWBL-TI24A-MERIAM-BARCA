export interface McuPackage {
  id: number;
  name: string;
  slug: string;
  price: number;
  description: string;
  items: string[];
  preparation: string | null;
}

export interface McuBooking {
  id: number;
  bookingCode: string;
  mcuPackageId: number;
  mcuPackage?: McuPackage;
  plannedDate: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string | null;
  notes: string | null;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

export interface CreateMcuBookingPayload {
  mcuPackageId: number;
  plannedDate: string;
  patientName: string;
  patientPhone: string;
  patientEmail?: string;
  notes?: string;
}