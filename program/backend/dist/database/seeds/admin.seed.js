"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedAdmin = seedAdmin;
const admin_entity_1 = require("../../auth/entities/admin.entity");
const password_1 = require("../../common/utils/password");
async function seedAdmin(ds) {
    const repo = ds.getRepository(admin_entity_1.Admin);
    if ((await repo.count()) > 0)
        return console.log('- admins: sudah ada, dilewati');
    await repo.save(repo.create({
        username: 'admin',
        passwordHash: await (0, password_1.hashPassword)('admin123'),
    }));
    console.log('- admins: username admin, password admin123');
}
//# sourceMappingURL=admin.seed.js.map