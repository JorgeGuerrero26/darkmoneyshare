/**
 * Conversión de moneda ESTÁNDAR para web y móvil (contrato de paridad).
 * Copia canónica espejo en DarkMoney/src/modules/dashboard/lib/parity/currency.ts.
 *
 * Algoritmo: directa → inversa → amountInBaseCurrency → puente por tasas vía
 * moneda base → null. NUNCA fallback silencioso a 1: los montos no convertibles
 * deben sumar 0 y contarse en un `unconvertedCount` expuesto al usuario.
 */
/** Tasa from→to usando directa, inversa o puente vía la moneda base. */
export declare function resolveParityRate(map: Map<string, number>, from: string, to: string, baseCurrency: string): number | null;
export type ConvertParityAmountInput = {
    amount: number;
    /** Moneda del monto; si es null/undefined se asume la moneda base. */
    currencyCode?: string | null;
    /** Monto ya expresado en moneda base, si el backend lo provee. */
    amountInBaseCurrency?: number | null;
    baseCurrencyCode: string;
    targetCurrencyCode: string;
    exchangeRateMap: Map<string, number>;
};
/** Convierte un monto a la moneda destino, o null si no hay tasa posible. */
export declare function convertParityAmount({ amount, currencyCode, amountInBaseCurrency, baseCurrencyCode, targetCurrencyCode, exchangeRateMap, }: ConvertParityAmountInput): number | null;
