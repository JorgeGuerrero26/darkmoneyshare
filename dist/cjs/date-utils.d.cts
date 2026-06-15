/**
 * PARITY PORT — réplica de los helpers de date-fns que usa el dashboard móvil
 * (DarkMoneyApp). Mantener semántica idéntica; Perú no tiene DST así que el
 * truncado por milisegundos es equivalente al de date-fns.
 */
export declare function startOfDay(date: Date): Date;
export declare function endOfDay(date: Date): Date;
export declare function addDays(date: Date, amount: number): Date;
export declare function subDays(date: Date, amount: number): Date;
export declare function subMonths(date: Date, amount: number): Date;
export declare function startOfMonth(date: Date): Date;
export declare function endOfMonth(date: Date): Date;
/** Lunes como inicio de semana (weekStartsOn: 1), igual que el móvil. */
export declare function startOfWeekMonday(date: Date): Date;
/** date-fns differenceInDays: días completos entre fechas, truncando hacia 0. */
export declare function differenceInDays(later: Date, earlier: Date): number;
/** date-fns getDay: 0 = domingo … 6 = sábado. */
export declare function getDay(date: Date): number;
