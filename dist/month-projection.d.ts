/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * (buildMonthProjectionModel) — mantener en sincronía. SIN Monte Carlo ni
 * escenarios conservador/optimista (la web no los muestra).
 *
 * expectedBalance = patrimonio visible + comprometido a 30 días (obligaciones
 * con lógica de cuota, suscripciones activas e ingresos fijos activos) +
 * proyección variable (income/refund y expense) con ajuste por día de semana.
 */
import type { ParityConversionCtx, ParityMovement, ParityObligation, ParityRecurringIncome, ParitySubscription } from "./types.js";
export type ParityMonthProjection = {
    expectedBalance: number;
    committedInflow: number;
    committedOutflow: number;
    variableIncomeProjection: number;
    variableExpenseProjection: number;
    variableIncomeObserved: number;
    variableExpenseObserved: number;
    daysElapsed: number;
    remainingDays: number;
    unconvertedCount: number;
};
export declare function buildMonthProjection(movements: ParityMovement[], obligations: ParityObligation[], subscriptions: ParitySubscription[], recurringIncome: ParityRecurringIncome[], currentVisibleBalance: number, ctx: ParityConversionCtx, now?: Date): ParityMonthProjection;
/**
 * Serie de los últimos 30 días (paridad con lastThirtyDays del móvil) —
 * exportada por si la web quiere mostrar actividad reciente con el mismo corte.
 */
export declare function buildLastThirtyDaysVariableSeries(movements: ParityMovement[], ctx: ParityConversionCtx, now?: Date): {
    income: number;
    expense: number;
}[];
