import { QueryMcuDto } from './dto/query-mcu.dto';
import { McuService } from './mcu.service';
export declare class McuController {
    private readonly service;
    constructor(service: McuService);
    findAll(query: QueryMcuDto): Promise<import("./entities/mcu-package.entity").McuPackage[]>;
    findOne(slug: string): Promise<import("./entities/mcu-package.entity").McuPackage>;
}
