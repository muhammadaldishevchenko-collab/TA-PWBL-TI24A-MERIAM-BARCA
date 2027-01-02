"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.McuService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const enums_1 = require("../common/enums");
const booking_code_1 = require("../common/utils/booking-code");
const mcu_booking_entity_1 = require("./entities/mcu-booking.entity");
const mcu_package_entity_1 = require("./entities/mcu-package.entity");
let McuService = class McuService {
    pkgRepo;
    bookingRepo;
    constructor(pkgRepo, bookingRepo) {
        this.pkgRepo = pkgRepo;
        this.bookingRepo = bookingRepo;
    }
    findAllPackages(q) {
        const qb = this.pkgRepo.createQueryBuilder('p').where('p.isActive = true');
        if (q.search)
            qb.andWhere('p.name ILIKE :s', { s: `%${q.search}%` });
        return qb.orderBy('p.price', 'ASC').getMany();
    }
    async findPackageBySlug(slug) {
        const pkg = await this.pkgRepo.findOneBy({ slug, isActive: true });
        if (!pkg)
            throw new common_1.NotFoundException('Paket MCU tidak ditemukan');
        return pkg;
    }
    async findBookingByCode(code) {
        const booking = await this.bookingRepo.findOne({
            where: { bookingCode: code.toUpperCase() },
            relations: { mcuPackage: true },
        });
        if (!booking)
            throw new common_1.NotFoundException('Kode booking MCU tidak ditemukan');
        return booking;
    }
    async createBooking(dto) {
        const pkg = await this.pkgRepo.findOneBy({
            id: dto.mcuPackageId,
            isActive: true,
        });
        if (!pkg)
            throw new common_1.NotFoundException('Paket MCU tidak ditemukan');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (new Date(dto.plannedDate) < today) {
            throw new common_1.BadRequestException('Tanggal rencana pemeriksaan tidak boleh di masa lalu');
        }
        for (let i = 0; i < 5; i++) {
            try {
                const booking = this.bookingRepo.create({
                    ...dto,
                    bookingCode: (0, booking_code_1.generateBookingCode)('MCU'),
                    status: enums_1.BookingStatus.PENDING,
                });
                const saved = await this.bookingRepo.save(booking);
                return this.findBookingByCode(saved.bookingCode);
            }
            catch (e) {
                if (e?.code !== '23505')
                    throw e;
            }
        }
        throw new common_1.InternalServerErrorException('Gagal membuat kode booking, silakan coba lagi');
    }
};
exports.McuService = McuService;
exports.McuService = McuService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(mcu_package_entity_1.McuPackage)),
    __param(1, (0, typeorm_1.InjectRepository)(mcu_booking_entity_1.McuBooking)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], McuService);
//# sourceMappingURL=mcu.service.js.map