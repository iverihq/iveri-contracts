import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { HrWorkplaceProblemKind } from './hr-workplace-problem-kind.enum.js';
import type { HrWorkplaceProblemStatus } from './hr-workplace-problem-status.enum.js';

/** Something wrong at the workplace that nobody holds: a cold room, a broken lock. */
export interface HrWorkplaceProblemSummary {
    id: UUID;
    kind: HrWorkplaceProblemKind;
    status: HrWorkplaceProblemStatus;
    locationId: Nullable<UUID>;
    locationName: Nullable<string>;
    /** Where exactly: a floor, a room. */
    place: string;
    description: string;
    /** How many people have it: whoever reported it and everybody who joined. */
    peopleCount: number;
    /** The day it should be right, when somebody has said. */
    expectedOn: Nullable<string>;
    createdAt: IsoDateTime;
    answeredAt: Nullable<IsoDateTime>;
    /** What was written with the last answer; always there when it was declined. */
    answerNote: Nullable<string>;
    /** What somebody wrote when they last said it is still not right. */
    reopenedNote: Nullable<string>;
}

/** As a colleague sees it: never who reported it. */
export interface HrMyWorkplaceProblem extends HrWorkplaceProblemSummary {
    /** The reader reported it. */
    isMine: boolean;
    /** The reader reported it or said they have it too. */
    isAffected: boolean;
    /** The reader can take it back. */
    canWithdraw: boolean;
    /** The reader can still say it is not right. */
    canReopen: boolean;
}

/** The company's offices to choose from, and what is known there. */
export interface HrMyWorkplaceProblems {
    locations: { id: UUID; name: string }[];
    /** The reader's own office, chosen for them in the form. */
    myLocationId: Nullable<UUID>;
    /** Not settled first, then what was settled in the last days; newest first in each. */
    items: HrMyWorkplaceProblem[];
}

export interface HrWorkplaceProblemPerson {
    employeeId: UUID;
    employeeName: string;
}

/** As whoever looks after the offices sees it. */
export interface HrWorkplaceProblem extends HrWorkplaceProblemSummary {
    reportedBy: HrWorkplaceProblemPerson;
    /** Everybody else who has it, earliest first. */
    joinedBy: HrWorkplaceProblemPerson[];
    answeredByName: Nullable<string>;
}

export interface HrWorkplaceProblemsPage {
    items: HrWorkplaceProblem[];
    total: number;
    limit: number;
    offset: number;
}

/** How many problems nobody has taken on. */
export interface HrWorkplaceProblemsWaiting {
    waiting: number;
}

export interface HrReportWorkplaceProblemRequest {
    kind: HrWorkplaceProblemKind;
    locationId?: Nullable<UUID>;
    place: string;
    description: string;
}

export interface HrReopenWorkplaceProblemRequest {
    /** What is still wrong. */
    note: string;
}

export interface HrTakeOnWorkplaceProblemRequest {
    note?: Nullable<string>;
    expectedOn?: Nullable<string>;
}

export interface HrFinishWorkplaceProblemRequest {
    note?: Nullable<string>;
}

export interface HrDeclineWorkplaceProblemRequest {
    /** Why nothing will be done, shown to everybody who has it. */
    note: string;
}
