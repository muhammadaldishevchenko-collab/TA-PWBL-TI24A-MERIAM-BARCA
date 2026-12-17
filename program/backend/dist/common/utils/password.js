"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashPassword = hashPassword;
exports.comparePassword = comparePassword;
const bcrypt_1 = require("bcrypt");
const SALT_ROUNDS = 10;
function hashPassword(plain) {
    return (0, bcrypt_1.hash)(plain, SALT_ROUNDS);
}
function comparePassword(plain, hashed) {
    return (0, bcrypt_1.compare)(plain, hashed);
}
//# sourceMappingURL=password.js.map