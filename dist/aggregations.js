/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * Clasificación de movimientos, períodos y montos convertidos — mantener en sincronía.
 */
import { convertParityAmount } from "./currency.js";
import { startOfDay, startOfMonth, startOfWeekMonday, subDays, subMonths, } from "./date-utils.js";
import { movementActsAsExpense, movementActsAsIncome, movementDisplayAccountId, movementDisplayAmount, } from "./movement-amounts.js";
export function isIncome(m) {
    if (m.status !== "posted")
        return false;
    if (m.movementType === "obligation_opening")
        return false;
    return movementActsAsIncome(m);
}
export function isExpense(m) {
    if (m.status !== "posted")
        return false;
    if (m.movementType === "obligation_opening")
        return false;
    return movementActsAsExpense(m);
}
export function isTransfer(m) {
    return m.status === "posted" && m.movementType === "transfer";
}
export function isCategorizedCashflow(m) {
    if (m.status !== "posted")
        return false;
    return (m.movementType === "income" ||
        m.movementType === "refund" ||
        m.movementType === "expense" ||
        m.movementType === "subscription_payment" ||
        m.movementType === "obligation_payment");
}
export function inRange(m, start, end) {
    const d = new Date(m.occurredAt);
    return d >= start && d <= end;
}
export function getPeriodBounds(period, now) {
    if (period === "today") {
        const curStart = startOfDay(now);
        const curEnd = now;
        const yesterday = subDays(now, 1);
        const prevStart = startOfDay(yesterday);
        const prevEnd = yesterday;
        return { curStart, curEnd, prevStart, prevEnd };
    }
    if (period === "week") {
        const curStart = startOfWeekMonday(now);
        const curEnd = now;
        const prevStart = subDays(curStart, 7);
        const prevEnd = subDays(now, 7);
        return { curStart, curEnd, prevStart, prevEnd };
    }
    if (period === "month") {
        const curStart = startOfMonth(now);
        const curEnd = now;
        const prevMonthDate = subMonths(now, 1);
        const prevStart = startOfMonth(prevMonthDate);
        const dayOfMonth = now.getDate();
        const prevEnd = new Date(prevMonthDate.getFullYear(), prevMonthDate.getMonth(), dayOfMonth, now.getHours(), now.getMinutes(), now.getSeconds());
        return { curStart, curEnd, prevStart, prevEnd };
    }
    // last_30
    const curStart = subDays(now, 29);
    const curEnd = now;
    const prevStart = subDays(now, 59);
    const prevEnd = subDays(now, 30);
    return { curStart, curEnd, prevStart, prevEnd };
}
function convertedMovementAmount(m, ctx) {
    const raw = movementDisplayAmount(m);
    const accountId = movementDisplayAccountId(m);
    const currency = accountId ? ctx.accountCurrencyMap.get(accountId) : undefined;
    return (convertParityAmount({
        amount: raw,
        currencyCode: currency,
        baseCurrencyCode: ctx.baseCurrency,
        targetCurrencyCode: ctx.displayCurrency,
        exchangeRateMap: ctx.exchangeRateMap,
    }) ?? 0);
}
export function incomeAmt(m, ctx) {
    return convertedMovementAmount(m, ctx);
}
export function expenseAmt(m, ctx) {
    return convertedMovementAmount(m, ctx);
}
export function transferAmt(m, ctx) {
    return convertedMovementAmount(m, ctx);
}
export function selectPeriodTotals(movements, start, end, ctx) {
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
