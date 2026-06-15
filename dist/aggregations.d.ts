/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * Clasificación de movimientos, períodos y montos convertidos — mantener en sincronía.
 */
import type { ParityConversionCtx, ParityMovement, Period } from "./types.js";
export declare function isIncome(m: ParityMovement): boolean;
export declare function isExpense(m: ParityMovement): boolean;
export declare function isTransfer(m: ParityMovement): boolean;
export declare function isCategorizedCashflow(m: ParityMovement): boolean;
export declare function inRange(m: ParityMovement, start: Date, end: Date): boolean;
export declare function getPeriodBounds(period: Period, now: Date): {
    curStart: Date;
    curEnd: Date;
    prevStart: Date;
    prevEnd: Date;
};
export declare function incomeAmt(m: ParityMovement, ctx: ParityConversionCtx): number;
export declare function expenseAmt(m: ParityMovement, ctx: ParityConversionCtx): number;
export declare function transferAmt(m: ParityMovement, ctx: ParityConversionCtx): number;
export type PeriodTotalsParity = {
    income: number;
    expense: number;
    net: number;
};
export declare function selectPeriodTotals(movements: ParityMovement[], start: Date, end: Date, ctx: ParityConversionCtx): PeriodTotalsParity;
