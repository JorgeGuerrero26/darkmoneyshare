"use strict";
/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * (buildReviewInboxSnapshot) — mantener en sincronía. Los 7 contadores del móvil.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildReviewInboxSnapshot = buildReviewInboxSnapshot;
const aggregations_js_1 = require("./aggregations.js");
const date_utils_js_1 = require("./date-utils.js");
const dates_js_1 = require("./dates.js");
const duplicate_detection_js_1 = require("./duplicate-detection.js");
const movement_amounts_js_1 = require("./movement-amounts.js");
function buildReviewInboxSnapshot(movements, subscriptions, obligations, now = new Date()) {
    const today = now;
    const uncategorizedCount = movements.filter((movement) => movement.status === "posted" && (0, aggregations_js_1.isCategorizedCashflow)(movement) && movement.categoryId == null).length;
    const pendingMovementsCount = movements.filter((movement) => movement.status === "pending").length;
    const duplicateExpenseGroups = (0, duplicate_detection_js_1.findProbableDuplicateGroups)({
        movements: movements.filter(aggregations_js_1.isExpense),
        getAmount: movement_amounts_js_1.movementDisplayAmount,
    }).length;
    const subscriptionsAttentionCount = subscriptions.filter((subscription) => {
        if (subscription.status !== "active")
            return false;
        const dueDate = (0, dates_js_1.parseDisplayDate)(subscription.nextDueDate);
        return !subscription.accountId || dueDate < today;
    }).length;
    const activeObligations = obligations.filter((obligation) => obligation.pendingAmount > 0.009 && obligation.status !== "paid");
    const obligationsWithoutPlanCount = activeObligations.filter((obligation) => !obligation.dueDate &&
        !(obligation.installmentCount && obligation.installmentCount > 0) &&
        !(obligation.installmentAmount && obligation.installmentAmount > 0)).length;
    const staleObligationsCount = activeObligations.filter((obligation) => {
        const referenceDate = obligation.lastPaymentDate ?? obligation.startDate;
        if (!referenceDate)
            return true;
        return (0, date_utils_js_1.differenceInDays)(today, (0, dates_js_1.parseDisplayDate)(referenceDate)) > 50;
    }).length;
    const overdueObligationsCount = activeObligations.filter((obligation) => obligation.dueDate && (0, dates_js_1.parseDisplayDate)(obligation.dueDate) < today).length;
    const totalIssues = uncategorizedCount +
        pendingMovementsCount +
        duplicateExpenseGroups +
        subscriptionsAttentionCount +
        obligationsWithoutPlanCount +
        staleObligationsCount +
        overdueObligationsCount;
    return {
        duplicateExpenseGroups,
        obligationsWithoutPlanCount,
        overdueObligationsCount,
        pendingMovementsCount,
        staleObligationsCount,
        subscriptionsAttentionCount,
        totalIssues,
        uncategorizedCount,
    };
}
