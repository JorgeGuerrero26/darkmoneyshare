/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * (buildReviewInboxSnapshot) — mantener en sincronía. Los 7 contadores del móvil.
 */
import type { ParityMovement, ParityObligation, ParitySubscription } from "./types.js";
export type DashboardReviewInbox = {
    uncategorizedCount: number;
    pendingMovementsCount: number;
    duplicateExpenseGroups: number;
    subscriptionsAttentionCount: number;
    obligationsWithoutPlanCount: number;
    staleObligationsCount: number;
    overdueObligationsCount: number;
    totalIssues: number;
};
export declare function buildReviewInboxSnapshot(movements: ParityMovement[], subscriptions: ParitySubscription[], obligations: ParityObligation[], now?: Date): DashboardReviewInbox;
