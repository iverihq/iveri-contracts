import type { Nullable } from '../../../type/nil.type.js';
import type { GymBranch, GymBranchOccupancy } from '../gym-branch.type.js';
import type { GymLead } from '../gym-lead.type.js';
import type { GymExpiringMembership } from '../gym-membership.type.js';
import type { GymOwingMembership, GymTakingsReport } from '../gym-payment.type.js';
import type { GymOverview } from '../gym-report.type.js';
import type { GymSession } from '../gym-schedule.type.js';

import type { GymTenantAdminViewPart } from './gym-tenant-admin-view-part.type.js';

/**
 * The gym panel's overview (gym-tenant-admin-web), in one answer from `gym-tenant-admin-bff`, where it used to be a read
 * per list plus one takings report per branch and day: who is in, what runs today, what came in this week, who owes, whose
 * membership ends soon, the new enquiries and the owner's figures.
 *
 * The branches are the screen and fail it whole. Every other list is a part, each read only for somebody holding the
 * permission its `gym-api` route needs (`not-allowed` otherwise), so the front desk and a trainer each get the part of it
 * they may see, as the page decided before.
 */
export interface GymTenantAdminOverviewView {
    /** Today (`YYYY-MM-DD`) on the gym's clock: the first branch's zone, as the panel reads a date with no branch in play. */
    today: string;
    /** That zone (an IANA name), or null for a gym with no branch yet. */
    timeZone: Nullable<string>;
    /** Every branch, as `GET /branches` lists them. */
    branches: GymBranch[];
    /** How full each branch is now (`gym:door:read`). */
    occupancy: GymTenantAdminViewPart<GymBranchOccupancy[]>;
    /** Today's classes at every branch, in the gym's zone, as `GET /sessions?kind=class` lists them (`gym:schedule:read`). */
    todayClasses: GymTenantAdminViewPart<GymSession[]>;
    /**
     * One takings report per active branch and day, for the `takingsDays` days ending today (`gym:payment:read`). A day
     * one branch could not report is left out of the list rather than failing the part.
     */
    takings: GymTenantAdminViewPart<GymTakingsReport[]>;
    /** How many days `takings` covers, ending today. */
    takingsDays: number;
    /** Memberships with money still owed (`gym:payment:read`). */
    owing: GymTenantAdminViewPart<GymOwingMembership[]>;
    /** Memberships ending within `expiringWithinDays` days (`gym:member:read`). */
    expiring: GymTenantAdminViewPart<GymExpiringMembership[]>;
    /** How many days ahead `expiring` looks. */
    expiringWithinDays: number;
    /** Enquiries nobody has answered yet (`gym:lead:read`). */
    newLeads: GymTenantAdminViewPart<GymLead[]>;
    /** The owner's figures: active members and today's check-ins (`gym:report:read`). */
    report: GymTenantAdminViewPart<GymOverview>;
}
