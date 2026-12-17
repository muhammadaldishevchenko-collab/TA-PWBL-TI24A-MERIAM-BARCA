import { CreateMcuBookingDto } from './dto/create-mcu-booking.dto';
import { QueryMcuDto } from './dto/query-mcu.dto';
import { McuService } from './mcu.service';
export declare class McuController {
    private readonly service;
    constructor(service: McuService);
    findAll(query: QueryMcuDto): Promise<import("./entities/mcu-package.entity").McuPackage[]>;
    createBooking(dto: CreateMcuBookingDto): Promise<import("./entities/mcu-booking.entity").McuBooking>;
    findBooking(code: string): Promise<import("./entities/mcu-booking.entity").McuBooking>;
    findOne(slug: string): Promise<import("./entities/mcu-package.entity").McuPackage>;
}
