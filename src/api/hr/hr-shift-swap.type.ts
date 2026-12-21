import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { HrShiftSwapStatus } from './hr-shift-swap-status.enum.js';
import type { HrMyShift } from './hr-shift.type.js';
import type { HrSwapWarningKind } from './hr-swap-warning-kind.enum.js';

/**
 * A published shift somebody offers to a colleague by name or to the team. A colleague takes it, or takes it for a
 * shift of theirs, which the person who offered agrees to first; then whoever plans the rota approves, and only then
 * do the shifts change hands.
 */
export interface HrShiftSwap {
    id: UUID;
    status: HrShiftSwapStatus;
    /** The shift on offer. */
    shift: HrMyShift;
    /** Whose shift it is, or was before the swap. */
    fromEmployeeId: UUID;
    fromName: string;
    /** The colleague it was offered to by name, or null when it was offered to the team. */
    toName: Nullable<string>;
    /** Who said yes, or null while nobody has. */
    takenByName: Nullable<string>;
    /** The shift the colleague gives back, or null when they simply take the one on offer. */
    returnShift: Nullable<HrMyShift>;
    /** What the person who offered it wrote. */
    note: Nullable<string>;
    createdAt: IsoDateTime;
    decidedAt: Nullable<IsoDateTime>;
    /** The planner who approved or declined it. */
    decidedByName: Nullable<string>;
    /** The planner's reason, when they declined. */
    decisionNote: Nullable<string>;
}

/** The swaps a person is in or could answer, each list soonest shift first and ended ones after. */
export interface HrMyShiftSwaps {
    /** Shifts I offered: live ones, and those that ended in the last two weeks. */
    mine: HrShiftSwap[];
    /** Open offers I could answer: to me by name, or to a team I share a planner with. */
    forMe: HrShiftSwap[];
    /** Offers I said yes to: live ones, and those that ended in the last two weeks. */
    answered: HrShiftSwap[];
}

/** Somebody a shift can be offered to: on the staff list, with a sign-in, and planned by somebody who plans me too. */
export interface HrSwapColleague {
    employeeId: UUID;
    name: string;
    jobTitle: Nullable<string>;
}

export interface HrOfferShiftRequest {
    shiftId: UUID;
    /** Left out, the shift is offered to every colleague somebody plans together with me. */
    colleagueId?: Nullable<UUID>;
    note?: Nullable<string>;
}

export interface HrTakeShiftRequest {
    /** One of my own published shifts, given for it. Left out, I simply take the shift on offer. */
    returnShiftId?: Nullable<UUID>;
}

/** Something the planner should know about one side of a swap. */
export interface HrSwapWarning {
    kind: HrSwapWarningKind;
    /** Who the shift would go to. */
    employeeId: UUID;
    employeeName: string;
    /** The day of the shift, `YYYY-MM-DD`. */
    date: string;
}

/** A swap both sides agreed to, as whoever plans both of them sees it. */
export interface HrRotaSwap extends HrShiftSwap {
    warnings: HrSwapWarning[];
}

/** The swaps waiting for me as a planner, soonest shift first. */
export interface HrRotaSwaps {
    swaps: HrRotaSwap[];
}

export interface HrApproveSwapRequest {
    /**
     * Approve although somebody would work on a day of their time off. Without it such a swap is refused as `swap-away`,
     * so time off booked after the planner looked is never approved unseen.
     */
    acceptAway?: boolean;
}

export interface HrDeclineSwapRequest {
    /** The reason, shown to both people. */
    note: string;
}
