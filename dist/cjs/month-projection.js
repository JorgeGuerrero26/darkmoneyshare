"use strict";
/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * (buildMonthProjectionModel) — mantener en sincronía. SIN Monte Carlo ni
 * escenarios conservador/optimista (la web no los muestra).
 *
 * expectedBalance = patrimonio visible + comprometido a 30 días (obligaciones
 * con lógica de cuota, suscripciones activas e ingresos fijos activos) +
 * proyección variable (income/refund y expense) con ajuste por día de semana.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildMonthProjection = buildMonthProjection;
exports.buildLastThirtyDaysVariableSeries = buildLastThirtyDaysVariableSeries;
const aggregations_js_1 = require("./aggregations.js");
const date_utils_js_1 = require("./date-utils.js");
const future_flow_js_1 = require("./future-flow.js");
function buildMonthProjection(movements, obligations, subscriptions, recurringIncome, currentVisibleBalance, ctx, now = new Date()) {
    const today = now;
    const monthStart = (0, date_utils_js_1.startOfMonth)(today);
    const monthEnd = (0, date_utils_js_1.endOfMonth)(today);
    const remainingDays = Math.max(0, (0, date_utils_js_1.differenceInDays)(monthEnd, today));
    const daysElapsed = Math.max(1, (0, date_utils_js_1.differenceInDays)(today, monthStart) + 1);
    const futureWindows = (0, future_flow_js_1.buildFutureFlowWindows)(obligations, subscriptions, recurringIncome, ctx.displayCurrency, ctx.exchangeRateMap, currentVisibleBalance, ctx.baseCurrency, now);
    const monthWindow = futureWindows[2];
    const variableIncomeObserved = movements
        .filter((movement) => (0, aggregations_js_1.inRange)(movement, monthStart, today))
        .filter((movement) => movement.status === "posted")
        .filter((movement) => movement.movementType === "income" || movement.movementType === "refund")
        .reduce((sum, movement) => sum + (0, aggregations_js_1.incomeAmt)(movement, ctx), 0);
    const variableExpenseObserved = movements
        .filter((movement) => (0, aggregations_js_1.inRange)(movement, monthStart, today))
        .filter((movement) => movement.status === "posted")
        .filter((movement) => movement.movementType === "expense")
        .reduce((sum, movement) => sum + (0, aggregations_js_1.expenseAmt)(movement, ctx), 0);
    const incomeDailyAvg = variableIncomeObserved / daysElapsed;
    const expenseDailyAvg = variableExpenseObserved / daysElapsed;
    const variableIncomeProjection = incomeDailyAvg * remainingDays;
    const weeklyExpenseTotals = Array.from({ length: 7 }, () => ({ sum: 0, count: 0 }));
    for (const movement of movements.filter((m) => m.status === "posted" && m.movementType === "expense")) {
        const d = (0, date_utils_js_1.getDay)(new Date(movement.occurredAt));
        const idx = d === 0 ? 6 : d - 1;
        weeklyExpenseTotals[idx].sum += (0, aggregations_js_1.expenseAmt)(movement, ctx);
        weeklyExpenseTotals[idx].count += 1;
    }
    const weeksOfHistory = Math.floor(daysElapsed / 7);
    let variableExpenseProjection = expenseDailyAvg * remainingDays;
    if (weeksOfHistory >= 3 && expenseDailyAvg > 0.009) {
        const avgByDay = weeklyExpenseTotals.map((d) => (d.count > 0 ? d.sum / d.count : expenseDailyAvg));
        const meanDayAvg = avgByDay.reduce((s, v) => s + v, 0) / 7;
        if (meanDayAvg > 0.009) {
            const weights = avgByDay.map((v) => v / meanDayAvg);
            let remainingWeightedDays = 0;
            for (let i = 0; i < remainingDays; i++) {
                const d = (0, date_utils_js_1.addDays)(today, i + 1);
                const dow = (0, date_utils_js_1.getDay)(d);
                const idx = dow === 0 ? 6 : dow - 1;
                remainingWeightedDays += weights[idx];
            }
            variableExpenseProjection = expenseDailyAvg * remainingWeightedDays;
        }
    }
    const expectedBalance = currentVisibleBalance +
        monthWindow.expectedInflow -
        monthWindow.expectedOutflow +
        variableIncomeProjection -
        variableExpenseProjection;
    return {
        expectedBalance,
        committedInflow: monthWindow.expectedInflow,
        committedOutflow: monthWindow.expectedOutflow,
        variableIncomeProjection,
        variableExpenseProjection,
        variableIncomeObserved,
        variableExpenseObserved,
        daysElapsed,
        remainingDays,
        unconvertedCount: monthWindow.unconvertedCount,
    };
}
/**
 * Serie de los últimos 30 días (paridad con lastThirtyDays del móvil) —
 * exportada por si la web quiere mostrar actividad reciente con el mismo corte.
 */
function buildLastThirtyDaysVariableSeries(movements, ctx, now = new Date()) {
    return Array.from({ length: 30 }, (_, index) => {
        const day = (0, date_utils_js_1.subDays)(now, 29 - index);
        const start = (0, date_utils_js_1.startOfDay)(day);
        const end = (0, date_utils_js_1.endOfDay)(day);
        const income = movements
            .filter((movement) => (0, aggregations_js_1.inRange)(movement, start, end))
            .filter((movement) => movement.status === "posted")
            .filter((movement) => movement.movementType === "income" || movement.movementType === "refund")
            .reduce((sum, movement) => sum + (0, aggregations_js_1.incomeAmt)(movement, ctx), 0);
        const expense = movements
            .filter((movement) => (0, aggregations_js_1.inRange)(movement, start, end))
            .filter((movement) => movement.status === "posted")
            .filter((movement) => movement.movementType === "expense")
            .reduce((sum, movement) => sum + (0, aggregations_js_1.expenseAmt)(movement, ctx), 0);
        return { income, expense };
    });
}
