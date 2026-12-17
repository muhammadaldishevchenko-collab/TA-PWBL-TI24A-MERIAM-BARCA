"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateBookingCode = generateBookingCode;
const crypto_1 = require("crypto");
const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function generateBookingCode(prefix, date = new Date()) {
    let suffix = '';
    for (let i = 0; i < 4; i++)
        suffix += CHARS[(0, crypto_1.randomInt)(CHARS.length)];
    return `${prefix}-${date.getFullYear()}-${suffix}`;
}
//# sourceMappingURL=booking-code.js.map