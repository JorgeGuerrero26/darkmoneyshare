"use strict";
/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * Patrimonio = cuentas con includeInNetWorth && !isArchived, monto
 * (currentBalanceInBaseCurrency ?? currentBalance) convertido base→display.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildParityNetWorth = buildParityNetWorth;
const currency_js_1 = require("./currency.js");
function buildParityNetWorth(accounts, ctx) {
    let amount = 0;
    let unconvertedCount = 0;
    for (const account of accounts) {
        if (!account.includeInNetWorth || account.isArchived)
            continue;
        const raw = account.currentBalanceInBaseCurrency ?? account.currentBalance;
        // El móvil convierte desde la moneda base (el saldo ya viene en base).
        const converted = (0, currency_js_1.convertParityAmount)({
            amount: raw,
            currencyCode: ctx.baseCurrency,
            baseCurrencyCode: ctx.baseCurrency,
            targetCurrencyCode: ctx.displayCurrency,
            exchangeRateMap: ctx.exchangeRateMap,
        });
        if (converted === null) {
            unconvertedCount += 1;
            continue;
        }
        amount += converted;
    }
    return { amount, unconvertedCount };
}
