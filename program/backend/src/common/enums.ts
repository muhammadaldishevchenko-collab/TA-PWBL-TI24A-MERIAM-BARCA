export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum ServiceRequestType {
  KONSULTASI = 'konsultasi',
  HOME_CARE = 'home_care',
  DARURAT = 'darurat',
  PENUNJANG = 'penunjang',
}

export enum ServiceRequestStatus {
  NEW = 'new',
  PROCESSED = 'processed',
  DONE = 'done',
}
