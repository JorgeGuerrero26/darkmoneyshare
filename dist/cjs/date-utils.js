"use strict";
/**
 * PARITY PORT — réplica de los helpers de date-fns que usa el dashboard móvil
 * (DarkMoneyApp). Mantener semántica idéntica; Perú no tiene DST así que el
 * truncado por milisegundos es equivalente al de date-fns.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.startOfDay = startOfDay;
exports.endOfDay = endOfDay;
exports.addDays = addDays;
exports.subDays = subDays;
exports.subMonths = subMonths;
exports.startOfMonth = startOfMonth;
exports.endOfMonth = endOfMonth;
exports.startOfWeekMonday = startOfWeekMonday;
exports.differenceInDays = differenceInDays;
exports.getDay = getDay;
const DAY_MS = 86400000;
function startOfDay(date) {
    const next = new Date(date);
    next.setHours(0, 0, 0, 0);
    return next;
}
function endOfDay(date) {
    const next = new Date(date);
    next.setHours(23, 59, 59, 999);
    return next;
}
function addDays(date, amount) {
    const next = new Date(date);
    next.setDate(next.getDate() + amount);
    return next;
}
function subDays(date, amount) {
    return addDays(date, -amount);
}
function subMonths(date, amount) {
    const next = new Date(date);
    next.setMonth(next.getMonth() - amount);
    return next;
}
function startOfMonth(date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}
function endOfMonth(date) {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);
}
/** Lunes como inicio de semana (weekStartsOn: 1), igual que el móvil. */
function startOfWeekMonday(date) {
    const next = startOfDay(date);
    const currentDay = next.getDay();
    const diff = currentDay === 0 ? -6 : 1 - currentDay;
    next.setDate(next.getDate() + diff);
    return next;
}
/** date-fns differenceInDays: días completos entre fechas, truncando hacia 0. */
function differenceInDays(later, earlier) {
    return Math.trunc((later.getTime() - earlier.getTime()) / DAY_MS);
}
/** date-fns getDay: 0 = domingo … 6 = sábado. */
function getDay(date) {
    return date.getDay();
}
