/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * (buildFutureFlowWindows) — mantener en sincronía. Bordes de fecha EXACTOS al
 * móvil: dueDate ∈ [today, addDays(today, N)] sin startOfDay/endOfDay.
 */
import type { ParityObligation, ParityRecurringIncome, ParitySubscription } from "./types.js";
export type FutureFlowWindow = {
    days: number;
    expectedInflow: number;
    expectedOutflow: number;
    estimatedBalance: number;
    scheduledCount: number;
    receivableCount: number;
    payableCount: number;
    /** Ítems cuyo monto no pudo convertirse a la moneda activa (sumaron 0). */
    unconvertedCount: number;
};
export declare function buildFutureFlowWindows(obligations: ParityObligation[], subscriptions: ParitySubscription[], recurringIncome: ParityRecurringIncome[], displayCurrency: string, exchangeRateMap: Map<string, number>, currentVisibleBalance: number, baseCurrency?: string, now?: Date): FutureFlowWindow[];
