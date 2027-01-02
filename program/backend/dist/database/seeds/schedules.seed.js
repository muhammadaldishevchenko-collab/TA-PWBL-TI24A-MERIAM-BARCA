"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedSchedules = seedSchedules;
const doctor_entity_1 = require("../../doctors/entities/doctor.entity");
const schedule_entity_1 = require("../../schedules/entities/schedule.entity");
async function seedSchedules(ds) {
    const repo = ds.getRepository(schedule_entity_1.Schedule);
    if ((await repo.count()) > 0)
        return console.log('- schedules: sudah ada, dilewati');
    const doctors = await ds.getRepository(doctor_entity_1.Doctor).find({ order: { id: 'ASC' } });
    const rows = doctors.flatMap((d, i) => [
        {
            doctorId: d.id,
            dayOfWeek: (i % 5) + 1,
            startTime: '08:00',
            endTime: '12:00',
            slotMinutes: 30,
            quota: 8,
        },
        {
            doctorId: d.id,
            dayOfWeek: ((i + 2) % 5) + 1,
            startTime: '16:00',
            endTime: '20:00',
            slotMinutes: 30,
            quota: 8,
        },
    ]);
    await repo.save(rows.map((r) => repo.create(r)));
    console.log('- schedules: ' + rows.length + ' data');
}
//# sourceMappingURL=schedules.seed.js.map