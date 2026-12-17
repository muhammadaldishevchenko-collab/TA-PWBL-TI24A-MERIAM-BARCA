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
exports.CreateMcuBookingDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const constants_1 = require("../../common/constants");
class CreateMcuBookingDto {
    mcuPackageId;
    plannedDate;
    patientName;
    patientPhone;
    patientEmail;
    notes;
}
exports.CreateMcuBookingDto = CreateMcuBookingDto;
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)({ message: 'Paket MCU wajib dipilih' }),
    __metadata("design:type", Number)
], CreateMcuBookingDto.prototype, "mcuPackageId", void 0);
__decorate([
    (0, class_validator_1.IsDateString)({}, { message: 'Tanggal rencana tidak valid (format YYYY-MM-DD)' }),
    __metadata("design:type", String)
], CreateMcuBookingDto.prototype, "plannedDate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Nama lengkap wajib diisi' }),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], CreateMcuBookingDto.prototype, "patientName", void 0);
__decorate([
    (0, class_validator_1.Matches)(constants_1.PHONE_REGEX, { message: 'Nomor HP tidak valid' }),
    __metadata("design:type", String)
], CreateMcuBookingDto.prototype, "patientPhone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)({}, { message: 'Format email tidak valid' }),
    __metadata("design:type", String)
], CreateMcuBookingDto.prototype, "patientEmail", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], CreateMcuBookingDto.prototype, "notes", void 0);
//# sourceMappingURL=create-mcu-booking.dto.js.map