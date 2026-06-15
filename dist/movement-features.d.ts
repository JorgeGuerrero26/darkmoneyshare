export type AnalyticsMovementLike = {
    id: number;
    movementType: string;
    status: string;
    occurredAt: string;
    sourceAccountId: number | null;
    destinationAccountId: number | null;
    categoryId: number | null;
    counterpartyId: number | null;
    description: string;
};
export type MovementFeature = {
    id: number;
    normalizedDescription: string;
    tokens: string[];
    tokenSet: Set<string>;
    weekday: number;
    accountId: number | null;
    counterpartyId: number | null;
    categoryId: number | null;
    timestamp: number;
};
export declare function normalizeAnalyticsText(value: string): string;
export declare function tokenizeAnalyticsText(value: string): string[];
export declare function buildMovementFeature(movement: AnalyticsMovementLike): MovementFeature;
export declare function buildInverseDocumentFrequency(features: MovementFeature[]): Map<string, number>;
export declare function weightedJaccardSimilarity(left: MovementFeature, right: MovementFeature, idf: Map<string, number>): number;
export declare function amountSimilarity(leftAmount: number, rightAmount: number): number;
