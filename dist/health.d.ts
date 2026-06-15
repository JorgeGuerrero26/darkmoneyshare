/**
 * Salud financiera unificada (web + móvil). Score 0-100 con 4 sub-indicadores,
 * tomando la mecánica del móvil pero con los inputs sólidos de la web:
 * - dinero = solo líquido (cash/bank/savings), lo decide el caller
 * - cobertura = liquidMoney / gasto promedio de 6 meses (estable)
 * - savingsRate = periodNet / periodIncome (mismo período en ambas plataformas)
 */
export type HealthTone = "success" | "warning" | "danger";
export type HealthIndicator = {
    key: "savings" | "coverage" | "debt" | "overdue";
    label: string;
    score: number;
    valueLabel: string;
    interpret: string;
};
export type HealthScoreResult = {
    score: number;
    tone: HealthTone;
    headline: string;
    savingsRate: number | null;
    coverageMonths: number | null;
    debtToIncomeRatio: number | null;
    overdueCount: number;
    indicators: HealthIndicator[];
};
export type BuildHealthScoreInput = {
    /** Dinero líquido (solo cash/bank/savings), ya convertido a la moneda de vista. */
    liquidMoney: number;
    /** Gasto promedio mensual de los últimos 6 meses. */
    averageMonthlyExpense: number;
    /** Ingreso del período (mismo período que usa el resto del dashboard). */
    periodIncome: number;
    /** Neto del período (income - expense). */
    periodNet: number;
    /** Total por pagar (obligaciones activas payable), convertido. */
    totalPayable: number;
    /** Cantidad de obligaciones vencidas. */
    overdueCount: number;
};
export declare function buildHealthScore(input: BuildHealthScoreInput): HealthScoreResult;
