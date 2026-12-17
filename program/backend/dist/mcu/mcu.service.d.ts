import { Repository } from 'typeorm';
import { CreateMcuBookingDto } from './dto/create-mcu-booking.dto';
import { QueryMcuDto } from './dto/query-mcu.dto';
import { McuBooking } from './entities/mcu-booking.entity';
import { McuPackage } from './entities/mcu-package.entity';
export declare class McuService {
    private pkgRepo;
    private bookingRepo;
    constructor(pkgRepo: Repository<McuPackage>, bookingRepo: Repository<McuBooking>);
    findAllPackages(q: QueryMcuDto): Promise<McuPackage[]>;
    findPackageBySlug(slug: string): Promise<McuPackage>;
    findBookingByCode(code: string): Promise<McuBooking>;
    createBooking(dto: CreateMcuBookingDto): Promise<McuBooking>;
}
