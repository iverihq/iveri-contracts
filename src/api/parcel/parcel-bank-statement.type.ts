import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelBankColumn } from './parcel-bank-column.enum.js';
import type { ParcelBankDateFormat } from './parcel-bank-date-format.enum.js';
import type { ParcelBankLineAction } from './parcel-bank-line-action.enum.js';
import type { ParcelBankLineState } from './parcel-bank-line-state.enum.js';
import type { ParcelBankPreset } from './parcel-bank-preset.enum.js';
import type { ParcelBankStatementStatus } from './parcel-bank-statement-status.enum.js';
import type { ParcelLedgerKind } from './parcel-ledger-kind.enum.js';

/**
 * How one money account's statements are read: which header names which column, how dates and numbers are written.
 * Saved per money account by the first upload a person mapped, so the next upload needs no choices.
 */
export interface ParcelBankColumnMapping {
    /** The header row, counted from 0 (rows above it, such as a bank's title lines, are skipped). */
    headerRowIndex: number;
    /** The header text of each column used, as the file writes it. `amount`, or `debit` and `credit`. */
    columns: Partial<Record<ParcelBankColumn, string>>;
    dateFormat: ParcelBankDateFormat;
    decimalSeparator: '.' | ',';
    /** With one `amount` column: true when money out is written negative (the usual way). */
    outflowIsNegative: boolean;
    /** The currency of lines when the file has no currency column; the account's own by default. */
    defaultCurrency: string;
}

/** A money account's saved way of reading its statements. */
export interface ParcelBankAccountMapping {
    moneyAccountId: UUID;
    preset: ParcelBankPreset;
    /** False for a bank preset nobody has confirmed against a real export yet. */
    isPresetConfirmed: boolean;
    mapping: ParcelBankColumnMapping;
    updatedAt: IsoDateTime;
}

/**
 * What a line could be attached to: one ledger entry, or an order's own entries together (its goods and the shop's
 * shipping, which a card pays as one amount). Best first.
 */
export interface ParcelBankCandidate {
    entryIds: UUID[];
    orderId: Nullable<UUID>;
    parcelId: Nullable<UUID>;
    kind: ParcelLedgerKind;
    /** The entry's day (an order's day for its entries together). */
    date: string;
    /** In the entry's currency, minor units, as the ledger signs it (a refund negative). */
    amountMinor: number;
    currency: string;
    lariMinor: Nullable<number>;
    /** The shop's or forwarder's name, or the entry's note. */
    label: string;
    /** The line's description names the shop or the forwarder. */
    isNameMatched: boolean;
    /** Same currency and the same amount to the minor unit; otherwise lari within the tolerance. */
    isExactAmount: boolean;
    /** Days from the entry's day to the line's day. */
    dayOffset: number;
}

/** One statement row, read with the account's mapping. Card numbers are masked to their last four digits. */
export interface ParcelBankLine {
    id: UUID;
    /** 1-based row in the file, header included, for the person to find it. */
    rowNumber: number;
    state: ParcelBankLineState;
    /** `YYYY-MM-DD`; null when unreadable. */
    date: Nullable<string>;
    /** Minor units of `currency`, as the ledger signs it: money out positive, money in negative. */
    amountMinor: Nullable<number>;
    currency: string;
    description: string;
    reference: Nullable<string>;
    balanceMinor: Nullable<number>;
    /** The line in lari: itself in lari, else at NBG's rate of its day; null while that rate is pending. */
    lariMinor: Nullable<number>;
    /** Best first, at most five; empty once settled. */
    candidates: ParcelBankCandidate[];
    /** The entries an apply attached it to, or the entry it created. */
    entryIds: UUID[];
    /** Why an unreadable row was not read: `date`, `amount` or `currency`. */
    issue: Nullable<string>;
}

/** How many lines stand in one state. */
export interface ParcelBankStateCount {
    state: ParcelBankLineState;
    count: number;
}

/** One uploaded statement, without its lines (the list). */
export interface ParcelBankStatementSummary {
    id: UUID;
    moneyAccountId: UUID;
    fileName: Nullable<string>;
    status: ParcelBankStatementStatus;
    preset: ParcelBankPreset;
    isPresetConfirmed: boolean;
    /** The first and last day its lines name. */
    firstDate: Nullable<string>;
    lastDate: Nullable<string>;
    counts: ParcelBankStateCount[];
    uploadedByUserId: UUID;
    createdAt: IsoDateTime;
    appliedAt: Nullable<IsoDateTime>;
}

/**
 * One statement with its lines: the dry run. Nothing reaches the ledger until an apply. While `needs-mapping`, `lines`
 * is empty and `headers` and `sampleRows` show the file so the person can choose its columns.
 */
export interface ParcelBankStatement extends ParcelBankStatementSummary {
    mapping: Nullable<ParcelBankColumnMapping>;
    /** The cells of the header row as read (or of the first row while nothing is chosen). */
    headers: string[];
    /** The first rows after it, masked, at most ten. */
    sampleRows: string[][];
    lines: ParcelBankLine[];
}

/**
 * The multipart fields of an upload, beside `file` (CSV or XLSX). Without a `mapping` the account's saved one is used,
 * else the preset's, else the header row is read; a file whose columns cannot be told waits in `needs-mapping`.
 */
export interface UploadParcelBankStatementRequest {
    moneyAccountId: UUID;
    preset?: ParcelBankPreset;
}

/** Choose a statement's columns; saved on its money account for the next upload. */
export interface SaveParcelBankMappingRequest {
    preset?: ParcelBankPreset;
    mapping: ParcelBankColumnMapping;
}

/**
 * What to do with one line. `link` attaches it to `entryIds` (a candidate's, or entries the person chose); `create`
 * makes a manual entry on the statement's account with `kind`, `categoryId`, `personId` and `note`; `ignore` settles it
 * with nothing written.
 */
export interface ParcelBankLineDecision {
    lineId: UUID;
    action: ParcelBankLineAction;
    entryIds?: UUID[];
    kind?: ParcelLedgerKind;
    categoryId?: Nullable<UUID>;
    personId?: Nullable<UUID>;
    note?: Nullable<string>;
}

/**
 * Settle lines. A `matched` line not named is linked to its candidate; every other line not named stays open for a
 * later apply. A line is settled once per account, however many statements carry it.
 */
export interface ApplyParcelBankStatementRequest {
    decisions: ParcelBankLineDecision[];
    /** Link every `matched` line not named in `decisions` (true by default). */
    linkMatched?: boolean;
}
