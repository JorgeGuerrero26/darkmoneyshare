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
export function buildParityExchangeRateMap(rates: ExchangeRateLike[]): Map<string, number> {
  const map = new Map<string, number>();
  for (const rate of rates) {
    const key = `${rate.fromCurrencyCode.toUpperCase()}:${rate.toCurrencyCode.toUpperCase()}`;
    if (!map.has(key) && rate.rate > 0) map.set(key, rate.rate);
  }
  return map;
}

export function buildAccountCurrencyMap(accounts: AccountCurrencyLike[]): Map<number, string> {
  const map = new Map<number, string>();
  for (const account of accounts) map.set(account.id, account.currencyCode);
  return map;
}
