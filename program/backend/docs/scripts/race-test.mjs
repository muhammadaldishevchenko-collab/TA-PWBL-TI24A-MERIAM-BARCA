// Jalankan: node docs/scripts/race-test.mjs   (backend harus hidup, Node 20+)
const BASE = 'http://localhost:4000/api';
const get = async (p) => (await (await fetch(BASE + p)).json()).data;

const [schedule] = await get('/schedules?doctorId=1');
const d = new Date();
do { d.setDate(d.getDate() + 1); } while (d.getDay() !== schedule.dayOfWeek);
const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const slot = schedule.startTime.slice(0, 5);
console.log(`Uji: jadwal ${schedule.id}, tanggal ${date}, slot ${slot}, 5 request SERENTAK`);

const results = await Promise.all(
  Array.from({ length: 5 }, (_, i) =>
    fetch(BASE + '/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        scheduleId: schedule.id, appointmentDate: date, slotTime: slot,
        patientName: `Pasien Uji ${i + 1}`, patientPhone: '081234567890',
      }),
    }).then(async (r) => ({ status: r.status, body: await r.json() })),
  ),
);
console.table(results.map((r) => ({ status: r.status, hasil: r.body.data?.bookingCode ?? r.body.message })));
