"use strict";
/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * Clasificación de movimientos, períodos y montos convertidos — mantener en sincronía.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.isIncome = isIncome;
exports.isExpense = isExpense;
exports.isTransfer = isTransfer;
exports.isCategorizedCashflow = isCategorizedCashflow;
exports.inRange = inRange;
exports.getPeriodBounds = getPeriodBounds;
exports.incomeAmt = incomeAmt;
exports.expenseAmt = expenseAmt;
exports.transferAmt = transferAmt;
exports.selectPeriodTotals = selectPeriodTotals;
const currency_js_1 = require("./currency.js");
const date_utils_js_1 = require("./date-utils.js");
const movement_amounts_js_1 = require("./movement-amounts.js");
function isIncome(m) {
    if (m.status !== "posted")
        return false;
    if (m.movementType === "obligation_opening")
        return false;
    return (0, movement_amounts_js_1.movementActsAsIncome)(m);
}
function isExpense(m) {
    if (m.status !== "posted")
        return false;
    if (m.movementType === "obligation_opening")
        return false;
    return (0, movement_amounts_js_1.movementActsAsExpense)(m);
}
function isTransfer(m) {
    return m.status === "posted" && m.movementType === "transfer";
}
function isCategorizedCashflow(m) {
    if (m.status !== "posted")
        return false;
    return (m.movementType === "income" ||
        m.movementType === "refund" ||
        m.movementType === "expense" ||
        m.movementType === "subscription_payment" ||
        m.movementType === "obligation_payment");
}
function inRange(m, start, end) {
    const d = new Date(m.occurredAt);
    return d >= start && d <= end;
}
function getPeriodBounds(period, now) {
    if (period === "today") {
        const curStart = (0, date_utils_js_1.startOfDay)(now);
        const curEnd = now;
        const yesterday = (0, date_utils_js_1.subDays)(now, 1);
        const prevStart = (0, date_utils_js_1.startOfDay)(yesterday);
        const prevEnd = yesterday;
        return { curStart, curEnd, prevStart, prevEnd };
    }
    if (period === "week") {
        const curStart = (0, date_utils_js_1.startOfWeekMonday)(now);
        const curEnd = now;
        const prevStart = (0, date_utils_js_1.subDays)(curStart, 7);
        const prevEnd = (0, date_utils_js_1.subDays)(now, 7);
        return { curStart, curEnd, prevStart, prevEnd };
    }
    if (period === "month") {
        const curStart = (0, date_utils_js_1.startOfMonth)(now);
        const curEnd = now;
        const prevMonthDate = (0, date_utils_js_1.subMonths)(now, 1);
        const prevStart = (0, date_utils_js_1.startOfMonth)(prevMonthDate);
        const dayOfMonth = now.getDate();
        const prevEnd = new Date(prevMonthDate.getFullYear(), prevMonthDate.getMonth(), dayOfMonth, now.getHours(), now.getMinutes(), now.getSeconds());
        return { curStart, curEnd, prevStart, prevEnd };
    }
    // last_30
    const curStart = (0, date_utils_js_1.subDays)(now, 29);
    const curEnd = now;
    const prevStart = (0, date_utils_js_1.subDays)(now, 59);
    const prevEnd = (0, date_utils_js_1.subDays)(now, 30);
    return { curStart, curEnd, prevStart, prevEnd };
}
function convertedMovementAmount(m, ctx) {
    const raw = (0, movement_amounts_js_1.movementDisplayAmount)(m);
    const accountId = (0, movement_amounts_js_1.movementDisplayAccountId)(m);
    const currency = accountId ? ctx.accountCurrencyMap.get(accountId) : undefined;
    return ((0, currency_js_1.convertParityAmount)({
        amount: raw,
        currencyCode: currency,
        baseCurrencyCode: ctx.baseCurrency,
        targetCurrencyCode: ctx.displayCurrency,
        exchangeRateMap: ctx.exchangeRateMap,
    }) ?? 0);
}
function incomeAmt(m, ctx) {
    return convertedMovementAmount(m, ctx);
}
function expenseAmt(m, ctx) {
    return convertedMovementAmount(m, ctx);
}
function transferAmt(m, ctx) {
    return convertedMovementAmount(m, ctx);
}
function selectPeriodTotals(movements, start, end, ctx) {
    let income = 0;
    let expense = 0;
    for (const movement of movements) {
        if (!inRange(movement, start, end))
            continue;
        if (isIncome(movement))
            income += incomeAmt(movement, ctx);
        else if (isExpense(movement))
            expense += expenseAmt(movement, ctx);
    }
    return { income, expense, net: income - expense };
}
