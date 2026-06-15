/**
 * Lógica compartida del dashboard (web + móvil). Fuente de verdad.
 * Perú siempre es UTC-5 (sin DST). El parsing de fechas de display debe ser
 * idéntico al móvil o los bordes de ventana difieren.
 */
export declare function isoToDateStr(isoString: string): string;
/**
 * Crea un Date LOCAL para mostrar una fecha almacenada en DB.
 * Parsea solo la parte de fecha (ignora la hora) para evitar desfases en render.
 */
export declare function parseDisplayDate(isoString: string): Date;
