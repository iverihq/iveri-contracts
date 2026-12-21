import type { UUID } from '../../type/uuid.type.js';

import type { LocalizedText } from './localized-text.type.js';

/** How many visits ended which way. The four parts add up to `visits`. */
export interface ClinicVisitCounts {
    visits: number;
    completed: number;
    cancelled: number;
    noShows: number;
    /** Still booked or checked in: yet to come, or never marked by the desk. */
    open: number;
}

/** The agreed price of completed visits in one currency. Not what was paid, which is what the takings say. */
export interface ClinicVisitValue {
    currency: string;
    amountMinor: number;
}

export interface ClinicVisitReportTotals extends ClinicVisitCounts {
    /** Clients with at least one completed visit in the period. */
    clients: number;
    /** Those of `clients` whose first completed visit at this clinic, at any branch, was in the period. */
    newClients: number;
    /** Time spent on completed visits, without the buffer after them. */
    completedMinutes: number;
    /** One line per currency, never converted. Empty when nothing was completed. */
    value: ClinicVisitValue[];
}

export interface ClinicVisitReportDay extends ClinicVisitCounts {
    /** The branch's own calendar day, `YYYY-MM-DD`. */
    date: string;
}

export interface ClinicVisitReportSpecialist extends ClinicVisitCounts {
    staffMemberId: UUID;
    displayName: string;
    completedMinutes: number;
    value: ClinicVisitValue[];
}

export interface ClinicVisitReportTreatment extends ClinicVisitCounts {
    treatmentId: UUID;
    name: LocalizedText;
    value: ClinicVisitValue[];
}

/**
 * One branch's visits over a period, by the day each visit starts on the branch's calendar
 * (`GET /reports/visits?locationId&from&to`, both days included, at most `CLINIC_VISIT_REPORT_MAX_DAYS`). It names no
 * client. A time that was only held for an online deposit nobody paid is not a visit and is not counted.
 */
export interface ClinicVisitReport {
    locationId: UUID;
    from: string;
    to: string;
    totals: ClinicVisitReportTotals;
    /** The same number of days just before `from`, to compare with. */
    previous: ClinicVisitReportTotals;
    /** Every day of the period, oldest first, including days with no visit. */
    days: ClinicVisitReportDay[];
    /** Specialists with a visit in the period, most completed first. */
    specialists: ClinicVisitReportSpecialist[];
    /** Treatments with a visit in the period, most completed first. */
    treatments: ClinicVisitReportTreatment[];
}
