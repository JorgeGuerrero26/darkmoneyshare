"use strict";
/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * (buildFutureFlowWindows) — mantener en sincronía. Bordes de fecha EXACTOS al
 * móvil: dueDate ∈ [today, addDays(today, N)] sin startOfDay/endOfDay.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildFutureFlowWindows = buildFutureFlowWindows;
const currency_js_1 = require("./currency.js");
const date_utils_js_1 = require("./date-utils.js");
const dates_js_1 = require("./dates.js");
function buildFutureFlowWindows(obligations, subscriptions, recurringIncome, displayCurrency, exchangeRateMap, currentVisibleBalance, baseCurrency = displayCurrency, now = new Date()) {
    const today = now;
    function convert(amount, currencyCode) {
        return (0, currency_js_1.convertParityAmount)({
            amount,
            currencyCode,
            baseCurrencyCode: baseCurrency,
            targetCurrencyCode: displayCurrency,
            exchangeRateMap,
        });
    }
    function obligationDueAmount(obligation) {
        if (obligation.installmentAmount && obligation.installmentAmount > 0) {
            return Math.min(obligation.pendingAmount, obligation.installmentAmount);
        }
        return obligation.pendingAmount;
    }
    return [7, 15, 30].map((days) => {
        const horizon = (0, date_utils_js_1.addDays)(today, days);
        let expectedInflow = 0;
        let expectedOutflow = 0;
        let receivableCount = 0;
        let payableCount = 0;
        let scheduledCount = 0;
        let unconvertedCount = 0;
        for (const obligation of obligations) {
            if (!obligation.dueDate || obligation.pendingAmount <= 0.009 || obligation.status === "paid")
                continue;
            const dueDate = (0, dates_js_1.parseDisplayDate)(obligation.dueDate);
            if (dueDate < today || dueDate > horizon)
                continue;
            const convertedAmount = convert(obligationDueAmount(obligation), obligation.currencyCode);
            if (convertedAmount === null)
                unconvertedCount += 1;
            scheduledCount += 1;
            if (obligation.direction === "receivable") {
                receivableCount += 1;
                expectedInflow += convertedAmount ?? 0;
            }
            else {
                payableCount += 1;
                expectedOutflow += convertedAmount ?? 0;
            }
        }
        for (const subscription of subscriptions) {
            if (subscription.status !== "active")
                continue;
            const dueDate = (0, dates_js_1.parseDisplayDate)(subscription.nextDueDate);
            if (dueDate < today || dueDate > horizon)
                continue;
            scheduledCount += 1;
            const convertedAmount = convert(subscription.amount, subscription.currencyCode);
            if (convertedAmount === null)
                unconvertedCount += 1;
            expectedOutflow += convertedAmount ?? 0;
        }
        for (const income of recurringIncome) {
            if (income.status !== "active")
                continue;
            const expectedDate = (0, dates_js_1.parseDisplayDate)(income.nextExpectedDate);
            if (expectedDate < today || expectedDate > horizon)
                continue;
            scheduledCount += 1;
            const convertedAmount = convert(income.amount, income.currencyCode);
            if (convertedAmount === null)
                unconvertedCount += 1;
            expectedInflow += convertedAmount ?? 0;
        }
        return {
            days,
            estimatedBalance: currentVisibleBalance + expectedInflow - expectedOutflow,
            expectedInflow,
            expectedOutflow,
            payableCount,
            receivableCount,
            scheduledCount,
            unconvertedCount,
        };
    });
}
