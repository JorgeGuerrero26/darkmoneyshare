/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * Patrimonio = cuentas con includeInNetWorth && !isArchived, monto
 * (currentBalanceInBaseCurrency ?? currentBalance) convertido base→display.
 */
import type { ParityConversionCtx } from "./types.js";
export type ParityNetWorthAccount = {
    currencyCode: string;
    currentBalance: number;
    currentBalanceInBaseCurrency?: number | null;
    isArchived: boolean;
    includeInNetWorth: boolean;
};
export type ParityNetWorthResult = {
    amount: number;
    unconvertedCount: number;
};
export declare function buildParityNetWorth(accounts: ParityNetWorthAccount[], ctx: ParityConversionCtx): ParityNetWorthResult;
