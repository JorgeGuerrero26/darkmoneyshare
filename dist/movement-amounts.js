/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * Heurística de clasificación y monto mostrado por movimiento.
 */
function toNumber(value) {
    return Number(value ?? 0);
}
export function movementIsTransfer(movement) {
    return movement.movementType === "transfer";
}
export function movementActsAsIncome(movement) {
    if (movement.movementType === "income" || movement.movementType === "refund")
        return true;
    if (movement.movementType === "expense" || movement.movementType === "subscription_payment")
        return false;
    if (movementIsTransfer(movement))
        return false;
    return toNumber(movement.destinationAmount) > toNumber(movement.sourceAmount);
}
export function movementActsAsExpense(movement) {
    if (movementIsTransfer(movement))
        return false;
    return !movementActsAsIncome(movement);
}
export function movementDisplayAmount(movement) {
    const raw = movementActsAsIncome(movement)
        ? movement.destinationAmount ?? movement.sourceAmount ?? 0
        : movement.sourceAmount ?? movement.destinationAmount ?? 0;
    return Math.abs(toNumber(raw));
}
export function movementDisplayAccountId(movement) {
    if (movementIsTransfer(movement)) {
        return movement.sourceAccountId ?? movement.destinationAccountId ?? null;
    }
    return movementActsAsIncome(movement)
        ? movement.destinationAccountId ?? movement.sourceAccountId ?? null
        : movement.sourceAccountId ?? movement.destinationAccountId ?? null;
}
