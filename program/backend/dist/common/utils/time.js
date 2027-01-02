"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateSlots = generateSlots;
exports.todayStr = todayStr;
exports.dayOfWeekOf = dayOfWeekOf;
exports.isRealDate = isRealDate;
exports.addDays = addDays;
exports.isPastSlot = isPastSlot;
const toMin = (t) => {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
};
const fmt = (n) => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
function generateSlots(start, end, minutes) {
    const slots = [];
    for (let t = toMin(start); t + minutes <= toMin(end); t += minutes)
        slots.push(fmt(t));
    return slots;
}
function todayStr(now = new Date()) {
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${m}-${d}`;
}
function dayOfWeekOf(dateStr) {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d).getDay();
}
function isRealDate(dateStr) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr))
        return false;
    const [y, m, d] = dateStr.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    return (date.getFullYear() === y &&
        date.getMonth() === m - 1 &&
        date.getDate() === d);
}
function addDays(dateStr, n) {
    const [y, m, d] = dateStr.split('-').map(Number);
    return todayStr(new Date(y, m - 1, d + n));
}
function isPastSlot(dateStr, slot, now = new Date()) {
    if (dateStr !== todayStr(now))
        return false;
    const nowMin = now.getHours() * 60 + now.getMinutes();
    return toMin(slot) <= nowMin;
}
//# sourceMappingURL=time.js.map