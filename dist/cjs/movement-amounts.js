"use strict";
/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * Heurística de clasificación y monto mostrado por movimiento.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.movementIsTransfer = movementIsTransfer;
exports.movementActsAsIncome = movementActsAsIncome;
exports.movementActsAsExpense = movementActsAsExpense;
exports.movementDisplayAmount = movementDisplayAmount;
exports.movementDisplayAccountId = movementDisplayAccountId;
function toNumber(value) {
    return Number(value ?? 0);
}
function movementIsTransfer(movement) {
    return movement.movementType === "transfer";
}
function movementActsAsIncome(movement) {
    if (movement.movementType === "income" || movement.movementType === "refund")
        return true;
    if (movement.movementType === "expense" || movement.movementType === "subscription_payment")
        return false;
    if (movementIsTransfer(movement))
        return false;
    return toNumber(movement.destinationAmount) > toNumber(movement.sourceAmount);
}
function movementActsAsExpense(movement) {
    if (movementIsTransfer(movement))
        return false;
    return !movementActsAsIncome(movement);
}
function movementDisplayAmount(movement) {
    const raw = movementActsAsIncome(movement)
        ? movement.destinationAmount ?? movement.sourceAmount ?? 0
        : movement.sourceAmount ?? movement.destinationAmount ?? 0;
    return Math.abs(toNumber(raw));
}
function movementDisplayAccountId(movement) {
    if (movementIsTransfer(movement)) {
        return movement.sourceAccountId ?? movement.destinationAccountId ?? null;
    }
    return movementActsAsIncome(movement)
        ? movement.destinationAccountId ?? movement.sourceAccountId ?? null
        : movement.sourceAccountId ?? movement.destinationAccountId ?? null;
}
