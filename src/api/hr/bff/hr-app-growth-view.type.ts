import type { HrGoal, HrOneToOne, HrReview } from '../hr-performance.type.js';

import type { HrViewPart } from './hr-view-part.type.js';

/**
 * Everything the HR phone app's growth screen draws, in one answer from `hr-app-bff`.
 *
 * Goals, reviews and one-to-ones are three sections of one screen, so each is a part: one that cannot be read says so
 * in its own section while the others draw. `reviews` are the person's own and `reviewsToWrite` the ones they write
 * for somebody else.
 */
export interface HrAppGrowthView {
    goals: HrViewPart<HrGoal[]>;
    reviews: HrViewPart<HrReview[]>;
    reviewsToWrite: HrViewPart<HrReview[]>;
    oneToOnes: HrViewPart<HrOneToOne[]>;

    /**
     * Somebody reports to this person, so they can book a one-to-one. Leading a team does not count, because
     * one-to-ones stay with the reporting line. False when the answer could not be read.
     */
    hasReports: boolean;
}
