/**
 * Constructores de mapas de tasas y monedas por cuenta. Tipos estructurales
 * mínimos para no acoplar al domain de ninguna plataforma.
 */
export type ExchangeRateLike = {
    fromCurrencyCode: string;
    toCurrencyCode: string;
    rate: number;
};
export type AccountCurrencyLike = {
    id: number;
    currencyCode: string;
};
/** Mapa "FROM:TO" → rate. Conserva la PRIMERA tasa por par (como el móvil). */
export declare function buildParityExchangeRateMap(rates: ExchangeRateLike[]): Map<string, number>;
export declare function buildAccountCurrencyMap(accounts: AccountCurrencyLike[]): Map<number, string>;
