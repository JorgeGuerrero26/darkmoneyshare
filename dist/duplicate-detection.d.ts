import { type AnalyticsMovementLike } from "./movement-features.js";
export type ProbableDuplicateGroup = {
    key: string;
    movementIds: number[];
    score: number;
    reasons: string[];
};
type FindProbableDuplicateGroupsOptions<TMovement extends AnalyticsMovementLike> = {
    movements: TMovement[];
    getAmount: (movement: TMovement) => number;
    maxDaysApart?: number;
};
export declare function findProbableDuplicateGroups<TMovement extends AnalyticsMovementLike>({ movements, getAmount, maxDaysApart, }: FindProbableDuplicateGroupsOptions<TMovement>): ProbableDuplicateGroup[];
export {};
