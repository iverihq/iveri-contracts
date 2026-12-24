import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { MessageAuthorType } from './message-author-type.enum.js';

/** How many days back an answer times report may look, today included. */
export const ANSWER_TIMES_DAYS = [7, 30, 90] as const;

export type AnswerTimesDays = (typeof ANSWER_TIMES_DAYS)[number];

/**
 * How long customers waited for a reply.
 *
 * A **wait** starts at the first message a customer writes after the company's last reply (or after the conversation was
 * closed) and ends at the next reply that went out, an agent's or the AI agent's. Messages the customer adds meanwhile
 * belong to the same wait, a failed reply ends nothing, and a note is not a reply. Only the company's working hours count
 * as time; a company that has not entered them counts nights and days off too.
 */
export interface AnswerTimesFigures {
    /** Waits that started, which is `answered + closedUnanswered + waiting`. */
    waits: number;
    answered: number;
    /** Ended by somebody closing the conversation with no reply, such as after "thank you". No time is counted. */
    closedUnanswered: number;
    /** Not answered yet. */
    waiting: number;
    /** Half the answered waits were no longer than this. Null when none was answered. */
    medianSeconds: Nullable<number>;
    /** Nine answered waits in ten were no longer than this. Null when none was answered. */
    ninetiethSeconds: Nullable<number>;
}

/**
 * One day's working hours, as wall-clock times in the company's zone. `dayOfWeek` is 0 for Sunday and the times are
 * `HH:mm`. A `closesAt` at or before `opensAt` runs past midnight and belongs to the day it began.
 */
export interface UniboxWorkingPeriod {
    dayOfWeek: number;
    opensAt: string;
    closesAt: string;
}

/**
 * What `PUT /api/v1/answer-times/working-hours` answers. At most one period a day, none running into the next.
 * They decide only which seconds of a wait count: nobody is kept from writing or answering outside them.
 */
export interface UniboxWorkingHours {
    /** Empty for around the clock, which is where every company starts. */
    periods: UniboxWorkingPeriod[];
    /** Whether Georgia's public holidays count as days off. Without hours it changes nothing. */
    areHolidaysOff: boolean;
}

/** `PUT /api/v1/answer-times/working-hours`. */
export interface SetUniboxWorkingHoursBody {
    periods: UniboxWorkingPeriod[];
    /** Left out, the company's choice stays as it is. */
    areHolidaysOff?: boolean;
}

/** The waits that started on one day. */
export interface AnswerTimesDay extends AnswerTimesFigures {
    /** `YYYY-MM-DD` in the report's time zone. */
    day: string;
}

/** The waits one person, or the AI agent, ended with a reply. */
export interface AnswerTimesAnswerer {
    /** `agent` or `ai`. */
    authorType: MessageAuthorType;
    /** The person, whom a client names from `GET /agents`; null for the AI agent. */
    userId: Nullable<UUID>;
    answered: number;
    medianSeconds: number;
    ninetiethSeconds: number;
}

/** `GET /api/v1/answer-times`. Names no customer and quotes no message. */
export interface AnswerTimes {
    /** First and last day, `YYYY-MM-DD`, both included, in `timeZone`. The last is today. */
    from: string;
    to: string;
    /** The company's IANA time zone, which decides where a day begins. */
    timeZone: string;
    /** The hours the seconds are counted in. Empty when every hour counts. */
    workingPeriods: UniboxWorkingPeriod[];
    /** Whether Georgia's public holidays count as days off beside the hours. */
    areHolidaysOff: boolean;
    /** The public holidays of the report that did not count, `YYYY-MM-DD`, oldest first. */
    holidaysOff: string[];
    totals: AnswerTimesFigures;
    /** Every day of the report, the quiet ones included, oldest first. */
    days: AnswerTimesDay[];
    /** Whoever answered the most waits first. */
    answerers: AnswerTimesAnswerer[];
}

export interface GetAnswerTimesQuery {
    days: AnswerTimesDays;
}

/** `PUT /api/v1/answer-times/time-zone`. An IANA name; one the service does not know is a 400. */
export interface SetAnswerTimesTimeZoneBody {
    timeZone: string;
}

export interface AnswerTimesTimeZone {
    timeZone: string;
}
