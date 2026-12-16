import type { ParcelBudget } from '../parcel-ledger.type.js';
import type { ParcelReportRow } from '../parcel-report.type.js';

import type { ParcelHomeCounts, ParcelHomeLists, ParcelPeopleNames } from './parcel-home-summary.type.js';
import type { ParcelViewPart } from './parcel-view-part.type.js';
import type { ParcelWebViewGap } from './parcel-web-view-gap.enum.js';

/** The website's home screen in one request: what is coming, what needs doing, this month's money and budgets. */
export interface ParcelWebHomeView {
    counts: ParcelViewPart<ParcelHomeCounts, ParcelWebViewGap>;
    lists: ParcelViewPart<ParcelHomeLists, ParcelWebViewGap>;
    /** This month so far, the `total` row of a spending report. */
    month: ParcelViewPart<ParcelReportRow, ParcelWebViewGap>;
    budgets: ParcelViewPart<ParcelBudget[], ParcelWebViewGap>;
    unreadNotices: ParcelViewPart<number, ParcelWebViewGap>;
    people: ParcelPeopleNames;
}
