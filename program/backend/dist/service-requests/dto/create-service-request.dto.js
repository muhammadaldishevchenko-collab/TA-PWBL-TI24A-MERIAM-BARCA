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
exports.CreateServiceRequestDto = void 0;
const class_validator_1 = require("class-validator");
const constants_1 = require("../../common/constants");
const enums_1 = require("../../common/enums");
class CreateServiceRequestDto {
    type;
    patientName;
    phone;
    message;
}
exports.CreateServiceRequestDto = CreateServiceRequestDto;
__decorate([
    (0, class_validator_1.IsEnum)(enums_1.ServiceRequestType, { message: 'Jenis layanan tidak valid' }),
    __metadata("design:type", String)
], CreateServiceRequestDto.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Nama wajib diisi' }),
    (0, class_validator_1.MaxLength)(150),
    __metadata("design:type", String)
], CreateServiceRequestDto.prototype, "patientName", void 0);
__decorate([
    (0, class_validator_1.Matches)(constants_1.PHONE_REGEX, { message: 'Nomor HP tidak valid' }),
    __metadata("design:type", String)
], CreateServiceRequestDto.prototype, "phone", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Pesan wajib diisi' }),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], CreateServiceRequestDto.prototype, "message", void 0);
//# sourceMappingURL=create-service-request.dto.js.map