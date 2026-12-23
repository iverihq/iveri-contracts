import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { RecordSmsConsentRequest } from './sms-contact.type.js';

export enum SmsImportState {
    /** Read and checked; nobody is added yet. */
    PREVIEW = 'preview',
    RUNNING = 'running',
    DONE = 'done',
    FAILED = 'failed',
}

export enum SmsImportProblem {
    NUMBER_MISSING = 'number-missing',
    NUMBER_INVALID = 'number-invalid',
    NUMBER_FOREIGN = 'number-foreign',
    /** The same number is on an earlier line. */
    REPEATED = 'repeated',
    VALUE_TOO_LONG = 'value-too-long',
    /** Not a date, in a column of dates or birthdays. */
    DATE_INVALID = 'date-invalid',
}

export enum SmsImportColumnRole {
    NUMBER = 'number',
    FIRST_NAME = 'first-name',
    LAST_NAME = 'last-name',
    NOTE = 'note',
    /** A day and a month, in any form a spreadsheet writes a date. The year is not kept. */
    BIRTHDAY = 'birthday',
    /** A date kept under its own heading. */
    DATE = 'date',
    /** Kept as an extra field under its own heading. */
    FIELD = 'field',
    IGNORED = 'ignored',
}

export interface SmsImportColumn {
    /** The heading, as it stands in the file. */
    heading: string;
    role: SmsImportColumnRole;
}

export interface SmsImportRow {
    /** The line in the file, counting the headings as 1. */
    line: number;
    number: Nullable<string>;
    name: Nullable<string>;
    problem: Nullable<SmsImportProblem>;
}

/** `POST /contacts/imports`, a CSV file or cells copied out of a spreadsheet, as text. Adds nobody. */
export interface PreviewSmsImportRequest {
    text: string;
    /** How to read the columns. Omitted, `sms-api` guesses from the headings. */
    columns?: SmsImportColumnRole[];
}

export interface SmsImport {
    id: UUID;
    state: SmsImportState;
    columns: SmsImportColumn[];
    /** The first lines, and then lines with a problem, up to `SMS_LIMITS.importPreviewRows` in all. */
    rows: SmsImportRow[];
    totalCount: number;
    /** People who are new. */
    newCount: number;
    /** People the company has already; their names are filled in, never emptied. */
    knownCount: number;
    problemCount: number;
    /** Of those, how many are on the stop list. They stay on it whatever the import says. */
    stoppedCount: number;
    doneCount: number;
    createdAt: IsoDateTime;
    finishedAt: Nullable<IsoDateTime>;
}

/**
 * `POST /contacts/imports/:id/start`. `consent` is always said: the agreement these people gave, or `null` for people
 * who gave none and so receive no marketing.
 */
export interface StartSmsImportRequest {
    groupIds?: UUID[];
    consent: Nullable<RecordSmsConsentRequest>;
}
