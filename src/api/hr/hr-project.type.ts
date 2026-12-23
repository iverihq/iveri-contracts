import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { HrResourceStatus } from './hr-resource-status.enum.js';

/** Something people's working time goes to: a client's work, a product, an internal task. */
export interface HrProject {
    id: UUID;
    name: string;
    /** Whom it is for, in the company's own words. */
    clientName: Nullable<string>;
    /** The team that works on it, or null for everybody. */
    teamId: Nullable<UUID>;
    teamName: Nullable<string>;
    /** A closed project takes no new time and keeps what it has. */
    status: HrResourceStatus;
    /** All the time ever put down to it. */
    minutes: number;
}

export interface HrSaveProjectRequest {
    name: string;
    clientName?: Nullable<string>;
    teamId?: Nullable<UUID>;
}

export interface HrUpdateProjectRequest extends Partial<HrSaveProjectRequest> {
    status?: HrResourceStatus;
}

/** Time one person put down to one project on one day. */
export interface HrProjectTimeEntry {
    projectId: UUID;
    projectName: string;
    clientName: Nullable<string>;
    minutes: number;
    note: Nullable<string>;
}

export interface HrMyProjectDay {
    date: string;
    entries: HrProjectTimeEntry[];
    /** The sum of `entries`. */
    minutes: number;
    /** What the reader clocked that day, to compare with. The two never change each other. */
    clockedMinutes: number;
    /** Whether it can be changed: from 31 days back until today. */
    canChange: boolean;
}

/** The reader's week, Monday to Sunday. */
export interface HrMyProjectWeek {
    weekStart: string;
    today: string;
    /** The open projects the reader can put time down to. */
    projects: HrProjectChoice[];
    days: HrMyProjectDay[];
    minutes: number;
}

export interface HrProjectChoice {
    id: UUID;
    name: string;
    clientName: Nullable<string>;
}

/** The whole of one day: what is left out is removed. */
export interface HrSaveProjectDayRequest {
    entries: HrSaveProjectTimeEntry[];
}

export interface HrSaveProjectTimeEntry {
    projectId: UUID;
    /** In steps of five, more than nothing. A day holds no more than 24 hours. */
    minutes: number;
    note?: Nullable<string>;
}

/** Where a month's time went, the most first. */
export interface HrProjectTimeReport {
    /** `YYYY-MM`. */
    month: string;
    minutes: number;
    projects: HrProjectTimeRow[];
}

export interface HrProjectTimeRow {
    projectId: UUID;
    projectName: string;
    clientName: Nullable<string>;
    minutes: number;
    /** Who worked on it, the most first. */
    people: HrProjectTimePerson[];
}

export interface HrProjectTimePerson {
    employeeId: UUID;
    employeeName: string;
    minutes: number;
}
