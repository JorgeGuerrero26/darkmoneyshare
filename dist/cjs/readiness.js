"use strict";
/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * (learning / readinessScore). Los movimientos deben venir ordenados reciente
 * primero (igual que la query del dashboard) para que `oldest` sea el último.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildReadiness = buildReadiness;
const aggregations_js_1 = require("./aggregations.js");
const date_utils_js_1 = require("./date-utils.js");
function buildReadiness(movements, now = new Date()) {
    const posted = movements.filter((movement) => movement.status === "posted");
    const useful = posted.filter((movement) => movement.movementType !== "obligation_opening");
    const categorizedBase = useful.filter(aggregations_js_1.isCategorizedCashflow);
    const categorizedCount = categorizedBase.filter((movement) => movement.categoryId != null).length;
    const categorizedRate = categorizedBase.length > 0 ? categorizedCount / categorizedBase.length : 0;
    const oldest = useful[useful.length - 1];
    const historyDays = oldest
        ? Math.max(1, (0, date_utils_js_1.differenceInDays)(now, new Date(oldest.occurredAt)))
        : 0;
    const readinessScore = Math.round(Math.min(1, useful.length / 120) * 40 +
        Math.min(1, historyDays / 120) * 25 +
        categorizedRate * 35);
    return { categorizedRate, historyDays, readinessScore, usefulCount: useful.length };
}
