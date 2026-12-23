import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { HrInterviewClashKind } from './hr-interview-clash-kind.enum.js';
import type { HrInterviewStatus } from './hr-interview-status.enum.js';
import type { HrInterviewVerdict } from './hr-interview-verdict.enum.js';

/** When an interview could begin, on the company's clock. */
export interface HrInterviewTimeFields {
    date: string;
    /** Minutes after midnight, 0 to 1439. */
    startMinute: number;
}

/** One of the times an applicant can choose. */
export interface HrInterviewTime extends HrInterviewTimeFields {
    id: UUID;
}

/** What one interviewer wrote after talking to the applicant. */
export interface HrInterviewOpinion {
    verdict: HrInterviewVerdict;
    note: string;
    writtenAt: IsoDateTime;
}

export interface HrInterviewer {
    employeeId: UUID;
    employeeName: string;
    jobTitleName: Nullable<string>;
    /** Null until they write one. Other interviewers never see it. */
    opinion: Nullable<HrInterviewOpinion>;
}

/** An interview as whoever hires sees it. */
export interface HrInterview {
    id: UUID;
    applicationId: UUID;
    openingId: UUID;
    openingTitle: string;
    /** Null once the applicant's details have been removed. */
    applicantName: Nullable<string>;
    title: string;
    /** Where to come, or null when it is only at `linkUrl`. */
    place: Nullable<string>;
    /** An https address of the call. */
    linkUrl: Nullable<string>;
    durationMinutes: number;
    /** What the applicant is told. */
    applicantNote: Nullable<string>;
    /** What only the interviewers are told. */
    interviewerNote: Nullable<string>;
    /** The language the applicant is written to in. */
    localeCode: string;
    status: HrInterviewStatus;
    /** Every time offered last, soonest first, those already gone too. */
    times: HrInterviewTime[];
    /** The time chosen, while the interview stands. */
    agreedTime: Nullable<HrInterviewTimeFields>;
    /** What the applicant wrote when no time suited them. */
    applicantReply: Nullable<string>;
    /** Why it was called off, which the applicant and the interviewers were told. */
    calledOffNote: Nullable<string>;
    /** Whether the time chosen has come, on the company's clock. */
    hasBegun: boolean;
    interviewers: HrInterviewer[];
    /**
     * The applicant's own page, to send them another way when the email does not arrive. Null for a reader who may not
     * manage hiring, once the interview has begun or is called off, and where the company's site address is not set.
     */
    applicantUrl: Nullable<string>;
    createdAt: IsoDateTime;
    /** When the applicant last answered. */
    answeredAt: Nullable<IsoDateTime>;
}

/** For the panel's overview. */
export interface HrInterviewsWaiting {
    /** Interviews whose applicant needs other times. */
    noTimeCount: number;
    /** Interviews every offered time of which has gone without an answer. */
    lapsedCount: number;
}

export interface HrOfferInterviewRequest {
    title: string;
    /** At least one of `place` and `linkUrl` is needed. */
    place?: Nullable<string>;
    linkUrl?: Nullable<string>;
    durationMinutes: number;
    applicantNote?: Nullable<string>;
    interviewerNote?: Nullable<string>;
    /** `ka`, `ru` or `en`. */
    localeCode: string;
    /** One to five people on the staff list. */
    interviewerIds: UUID[];
    /** One to six, all still ahead. */
    times: HrInterviewTimeFields[];
}

/** Other times for the same interview. They replace those offered before, and a time already chosen. */
export interface HrOfferInterviewTimesRequest {
    times: HrInterviewTimeFields[];
}

export interface HrCallOffInterviewRequest {
    /** Why, shown to the applicant and the interviewers. */
    note: string;
}

export interface HrCheckInterviewTimesRequest {
    durationMinutes: number;
    interviewerIds: UUID[];
    times: HrInterviewTimeFields[];
}

/** An interviewer who may not be able to come at one of the times asked about. */
export interface HrInterviewClash extends HrInterviewTimeFields {
    employeeId: UUID;
    employeeName: string;
    kind: HrInterviewClashKind;
}

/** An interview the reader helps with. */
export interface HrMyInterview {
    id: UUID;
    openingTitle: string;
    /** Null once the applicant's details have been removed. */
    applicantName: Nullable<string>;
    title: string;
    place: Nullable<string>;
    linkUrl: Nullable<string>;
    durationMinutes: number;
    /** What the interviewers are told. */
    note: Nullable<string>;
    status: HrInterviewStatus;
    /** While the applicant chooses: the times still ahead, to keep free. Empty once one is chosen. */
    times: HrInterviewTimeFields[];
    agreedTime: Nullable<HrInterviewTimeFields>;
    hasBegun: boolean;
    /** The other interviewers. */
    colleagueNames: string[];
    /** Whether there is a CV the reader can open. */
    hasCv: boolean;
    /** The reader's own. */
    opinion: Nullable<HrInterviewOpinion>;
    /** Whether they can write or change it now: from when it begins until 14 days later. */
    canWriteOpinion: boolean;
}

export interface HrWriteInterviewOpinionRequest {
    verdict: HrInterviewVerdict;
    note: string;
}

/** What the applicant sees at the address they were sent, which is all they need to answer. */
export interface HrApplicantInterview {
    companyName: string;
    openingTitle: string;
    firstName: Nullable<string>;
    title: string;
    place: Nullable<string>;
    linkUrl: Nullable<string>;
    durationMinutes: number;
    note: Nullable<string>;
    /** Whose clock the times are on. */
    timeZone: string;
    localeCode: string;
    status: HrInterviewStatus;
    /** Those they can still choose, soonest first. */
    times: HrInterviewTime[];
    agreedTime: Nullable<HrInterviewTimeFields>;
    calledOffNote: Nullable<string>;
    hasBegun: boolean;
}

export interface HrChooseInterviewTimeRequest {
    timeId: UUID;
}

export interface HrDeclineInterviewTimesRequest {
    /** When they could come, in their own words. */
    note?: Nullable<string>;
}
