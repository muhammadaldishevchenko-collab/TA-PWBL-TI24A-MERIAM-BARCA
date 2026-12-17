import { type Relation } from 'typeorm';
import { BookingStatus } from '../../common/enums';
import { McuPackage } from './mcu-package.entity';
export declare class McuBooking {
    id: number;
    bookingCode: string;
    mcuPackageId: number;
    mcuPackage: Relation<McuPackage>;
    plannedDate: string;
    patientName: string;
    patientPhone: string;
    patientEmail: string | null;
    notes: string | null;
    status: BookingStatus;
    createdAt: Date;
    updatedAt: Date;
}
