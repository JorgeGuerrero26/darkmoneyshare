/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * Heurística de clasificación y monto mostrado por movimiento.
 */
type MovementLike = {
    movementType?: string | null;
    sourceAmount?: number | null;
    destinationAmount?: number | null;
    sourceAccountId?: number | null;
    destinationAccountId?: number | null;
};
export declare function movementIsTransfer(movement: MovementLike): boolean;
export declare function movementActsAsIncome(movement: MovementLike): boolean;
export declare function movementActsAsExpense(movement: MovementLike): boolean;
export declare function movementDisplayAmount(movement: MovementLike): number;
export declare function movementDisplayAccountId(movement: MovementLike): number | null;
export {};
