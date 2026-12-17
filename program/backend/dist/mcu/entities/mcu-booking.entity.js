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
Object.defineProperty(exports, "__esModule", { value: true });
exports.McuBooking = void 0;
const typeorm_1 = require("typeorm");
const typeorm_2 = require("typeorm");
const enums_1 = require("../../common/enums");
const mcu_package_entity_1 = require("./mcu-package.entity");
let McuBooking = class McuBooking {
    id;
    bookingCode;
    mcuPackageId;
    mcuPackage;
    plannedDate;
    patientName;
    patientPhone;
    patientEmail;
    notes;
    status;
    createdAt;
    updatedAt;
};
exports.McuBooking = McuBooking;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], McuBooking.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 20, unique: true }),
    __metadata("design:type", String)
], McuBooking.prototype, "bookingCode", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], McuBooking.prototype, "mcuPackageId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => mcu_package_entity_1.McuPackage, { onDelete: 'RESTRICT' }),
    (0, typeorm_1.JoinColumn)({ name: 'mcu_package_id' }),
    __metadata("design:type", Object)
], McuBooking.prototype, "mcuPackage", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], McuBooking.prototype, "plannedDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 150 }),
    __metadata("design:type", String)
], McuBooking.prototype, "patientName", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 20 }),
    __metadata("design:type", String)
], McuBooking.prototype, "patientPhone", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 150, nullable: true }),
    __metadata("design:type", Object)
], McuBooking.prototype, "patientEmail", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], McuBooking.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20, default: enums_1.BookingStatus.PENDING }),
    __metadata("design:type", String)
], McuBooking.prototype, "status", void 0);
__decorate([
    (0, typeorm_2.CreateDateColumn)(),
    __metadata("design:type", Date)
], McuBooking.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_2.UpdateDateColumn)(),
    __metadata("design:type", Date)
], McuBooking.prototype, "updatedAt", void 0);
exports.McuBooking = McuBooking = __decorate([
    (0, typeorm_1.Entity)('mcu_bookings')
], McuBooking);
//# sourceMappingURL=mcu-booking.entity.js.map