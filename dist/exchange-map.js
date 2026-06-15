/**
 * Constructores de mapas de tasas y monedas por cuenta. Tipos estructurales
 * mínimos para no acoplar al domain de ninguna plataforma.
 */
/** Mapa "FROM:TO" → rate. Conserva la PRIMERA tasa por par (como el móvil). */
export function buildParityExchangeRateMap(rates) {
    const map = new Map();
    for (const rate of rates) {
        const key = `${rate.fromCurrencyCode.toUpperCase()}:${rate.toCurrencyCode.toUpperCase()}`;
        if (!map.has(key) && rate.rate > 0)
            map.set(key, rate.rate);
    }
    return map;
}
export function buildAccountCurrencyMap(accounts) {
    const map = new Map();
    for (const account of accounts)
        map.set(account.id, account.currencyCode);
    return map;
}
