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
exports.McuController = void 0;
const common_1 = require("@nestjs/common");
const create_mcu_booking_dto_1 = require("./dto/create-mcu-booking.dto");
const query_mcu_dto_1 = require("./dto/query-mcu.dto");
const mcu_service_1 = require("./mcu.service");
let McuController = class McuController {
    service;
    constructor(service) {
        this.service = service;
    }
    findAll(query) {
        return this.service.findAllPackages(query);
    }
    createBooking(dto) {
        return this.service.createBooking(dto);
    }
    findBooking(code) {
        return this.service.findBookingByCode(code);
    }
    findOne(slug) {
        return this.service.findPackageBySlug(slug);
    }
};
exports.McuController = McuController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_mcu_dto_1.QueryMcuDto]),
    __metadata("design:returntype", void 0)
], McuController.prototype, "findAll", null);
__decorate([
    (0, common_1.Post)('bookings'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_mcu_booking_dto_1.CreateMcuBookingDto]),
    __metadata("design:returntype", void 0)
], McuController.prototype, "createBooking", null);
__decorate([
    (0, common_1.Get)('bookings/:code'),
    __param(0, (0, common_1.Param)('code')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], McuController.prototype, "findBooking", null);
__decorate([
    (0, common_1.Get)(':slug'),
    __param(0, (0, common_1.Param)('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], McuController.prototype, "findOne", null);
exports.McuController = McuController = __decorate([
    (0, common_1.Controller)('mcu'),
    __metadata("design:paramtypes", [mcu_service_1.McuService])
], McuController);
//# sourceMappingURL=mcu.controller.js.map