"use strict";
/**
 * Conversión de moneda ESTÁNDAR para web y móvil (contrato de paridad).
 * Copia canónica espejo en DarkMoney/src/modules/dashboard/lib/parity/currency.ts.
 *
 * Algoritmo: directa → inversa → amountInBaseCurrency → puente por tasas vía
 * moneda base → null. NUNCA fallback silencioso a 1: los montos no convertibles
 * deben sumar 0 y contarse en un `unconvertedCount` expuesto al usuario.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveParityRate = resolveParityRate;
exports.convertParityAmount = convertParityAmount;
function lookupRate(map, from, to) {
    if (from === to)
        return 1;
    const direct = map.get(`${from}:${to}`);
    if (direct)
        return direct;
    const inverse = map.get(`${to}:${from}`);
    if (inverse)
        return 1 / inverse;
    return null;
}
/** Tasa from→to usando directa, inversa o puente vía la moneda base. */
function resolveParityRate(map, from, to, baseCurrency) {
    const normalizedFrom = from.trim().toUpperCase();
    const normalizedTo = to.trim().toUpperCase();
    const normalizedBase = baseCurrency.trim().toUpperCase();
    const direct = lookupRate(map, normalizedFrom, normalizedTo);
    if (direct !== null)
        return direct;
    const toBase = lookupRate(map, normalizedFrom, normalizedBase);
    const baseToTarget = lookupRate(map, normalizedBase, normalizedTo);
    if (toBase !== null && baseToTarget !== null)
        return toBase * baseToTarget;
    return null;
}
/** Convierte un monto a la moneda destino, o null si no hay tasa posible. */
function convertParityAmount({ amount, currencyCode, amountInBaseCurrency, baseCurrencyCode, targetCurrencyCode, exchangeRateMap, }) {
    const base = baseCurrencyCode.trim().toUpperCase();
    const target = targetCurrencyCode.trim().toUpperCase();
    const source = (currencyCode ?? base).trim().toUpperCase();
    if (source === target)
        return amount;
    const directRate = lookupRate(exchangeRateMap, source, target);
    if (directRate !== null)
        return amount * directRate;
    if (amountInBaseCurrency !== null && amountInBaseCurrency !== undefined) {
        if (target === base)
            return amountInBaseCurrency;
        const baseToTarget = lookupRate(exchangeRateMap, base, target);
        if (baseToTarget !== null)
            return amountInBaseCurrency * baseToTarget;
    }
    const sourceToBase = lookupRate(exchangeRateMap, source, base);
    const baseToTarget = lookupRate(exchangeRateMap, base, target);
    if (sourceToBase !== null && baseToTarget !== null) {
        return amount * sourceToBase * baseToTarget;
    }
    return null;
}
