/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * (learning / readinessScore). Los movimientos deben venir ordenados reciente
 * primero (igual que la query del dashboard) para que `oldest` sea el último.
 */
import type { ParityMovement } from "./types.js";
export type ParityReadiness = {
    readinessScore: number;
    historyDays: number;
    usefulCount: number;
    categorizedRate: number;
};
export declare function buildReadiness(movements: ParityMovement[], now?: Date): ParityReadiness;
