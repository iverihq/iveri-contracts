import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { HrBankChangeStatus } from './hr-bank-change-status.enum.js';

/** A request to be paid into another account, as the person who asked sees it: never the whole number. */
export interface HrMyBankChange {
    id: UUID;
    /** The new account's last four characters. */
    ibanEnding: string;
    status: HrBankChangeStatus;
    note: Nullable<string>;
    createdAt: IsoDateTime;
    decidedAt: Nullable<IsoDateTime>;
    decidedByName: Nullable<string>;
    /** HR's reason, when it declined. */
    decisionNote: Nullable<string>;
}

/** Where my pay goes, as far as I may see it, and what I asked to change. */
export interface HrMyBankAccount {
    /** The last four characters of the account pay goes to now, or null when HR has none. */
    ibanEnding: Nullable<string>;
    /** The request waiting for HR, if there is one. */
    pending: Nullable<HrMyBankChange>;
    /** Earlier requests, newest first. */
    history: HrMyBankChange[];
}

export interface HrSubmitBankChangeRequest {
    /** The new account, spaces allowed; it is checked as an IBAN. */
    iban: string;
    /** Anything HR should know, such as which bank. */
    note?: Nullable<string>;
}

/**
 * A request as HR sees it: the whole new number, so it can be checked against the bank's own letter before pay goes to
 * it. Reading one is written in the access log.
 */
export interface HrBankChange {
    id: UUID;
    employeeId: UUID;
    employeeName: string;
    /** The last four characters of the account pay goes to now. */
    currentIbanEnding: Nullable<string>;
    /** The new account, grouped in fours. */
    iban: string;
    status: HrBankChangeStatus;
    note: Nullable<string>;
    createdAt: IsoDateTime;
    decidedAt: Nullable<IsoDateTime>;
    decidedByName: Nullable<string>;
    decisionNote: Nullable<string>;
}

export interface HrDecideBankChangeRequest {
    /** A reason, shown to the person; required to decline. */
    note?: Nullable<string>;
}

/** How many requests wait for HR. A number only, so reading it opens nobody's details and is not logged. */
export interface HrBankChangesWaiting {
    waiting: number;
}
