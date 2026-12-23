import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { SocialAppealStatus } from './social-appeal-status.enum.js';
import type { SocialCaseDecision } from './social-case-decision.enum.js';
import type { SocialCaseStatus } from './social-case-status.enum.js';
import type { SocialMemberStatus } from './social-member-status.enum.js';
import type { SocialMemberCard } from './social-member.type.js';
import type { SocialModerationReason } from './social-moderation-reason.enum.js';
import type { SocialPostAudience } from './social-post-audience.enum.js';
import type { SocialReportReason } from './social-report-reason.enum.js';
import type { SocialReportTarget } from './social-report-target.enum.js';
import type { SocialVideoState } from './social-video-state.enum.js';

export interface CreateSocialReportRequest {
    targetType: SocialReportTarget;
    targetId: UUID;
    reason: SocialReportReason;
    detail?: Nullable<string>;
}

/** A decision, as the member it was about reads it. */
export interface SocialNotice {
    id: UUID;
    decision: SocialCaseDecision;
    reason: SocialModerationReason;
    targetType: SocialReportTarget;
    excerpt: Nullable<string>;
    decidedAt: IsoDateTime;
    suspendedUntil: Nullable<IsoDateTime>;
    canAppeal: boolean;
    appealStatus: Nullable<SocialAppealStatus>;
    appealAnsweredAt: Nullable<IsoDateTime>;
}

export interface CreateSocialAppealRequest {
    statement: string;
}

/** What was reported, frozen when the case opened. */
export interface SocialCaseEvidence {
    text: Nullable<string>;
    imageUrls: string[];
    /** A reported video's poster only. Playing it goes through `SocialCaseVideoView`, which is logged. */
    videos: SocialCaseVideo[];
    /** A reported post's poll, its question and answers. How anybody voted is not part of a case. */
    poll: Nullable<SocialCaseEvidencePoll>;
    /** What a reported share carried, as its reporter saw it. It is somebody else's, and not what was reported. */
    sharedPost: Nullable<SocialCaseEvidenceSharedPost>;
    /** Who a reported post was for; null when something else was reported. Who is in a circle is not part of a case. */
    audience: Nullable<SocialPostAudience>;
    /** Its photographs or video were already covered when it was reported. */
    isCovered: boolean;
    /** Who a reported post said was in its photographs, as it was when it was reported. Empty for anything else. */
    people: SocialCaseEvidencePerson[];
    createdAt: Nullable<IsoDateTime>;
}

export interface SocialCaseEvidencePerson {
    memberId: UUID;
    handle: string;
    /** They had agreed to being named. */
    hasAgreed: boolean;
}

export interface SocialCaseEvidencePoll {
    question: string;
    options: string[];
}

export interface SocialCaseEvidenceSharedPost {
    postId: UUID;
    authorHandle: string;
    /** Its words, or its poll's question; null when it was photographs or a video alone. */
    text: Nullable<string>;
}

export interface SocialCaseVideo {
    id: UUID;
    state: SocialVideoState;
    width: number;
    height: number;
    durationMs: number;
    posterUrl: Nullable<string>;
}

/** The address of a reported video, handed out once per request and written to the access log. */
export interface SocialCaseVideoView {
    url: string;
    expiresAt: IsoDateTime;
}

export interface SocialCaseSummary {
    id: UUID;
    targetType: SocialReportTarget;
    targetId: UUID;
    status: SocialCaseStatus;
    subject: Nullable<SocialMemberCard>;
    excerpt: Nullable<string>;
    topReason: SocialReportReason;
    reportCount: number;
    isUrgent: boolean;
    claimedByMe: boolean;
    claimedUntil: Nullable<IsoDateTime>;
    openedAt: IsoDateTime;
    lastReportedAt: IsoDateTime;
    decision: Nullable<SocialCaseDecision>;
}

export interface SocialCaseReport {
    id: UUID;
    reporter: Nullable<SocialMemberCard>;
    reason: SocialReportReason;
    detail: Nullable<string>;
    createdAt: IsoDateTime;
}

export interface SocialCaseAction {
    id: UUID;
    decision: SocialCaseDecision;
    reason: SocialModerationReason;
    note: Nullable<string>;
    moderatorUserId: UUID;
    suspendedUntil: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
}

export interface SocialCaseDetail extends SocialCaseSummary {
    evidence: SocialCaseEvidence;
    reports: SocialCaseReport[];
    actions: SocialCaseAction[];
    subjectRecord: Nullable<SocialStaffMember>;
}

export interface DecideSocialCaseRequest {
    decision: SocialCaseDecision;
    reason: SocialModerationReason;
    /** Staff only. The member is told the reason, never this. */
    note?: Nullable<string>;
    suspendDays?: Nullable<number>;
}

/** A member as staff see them. */
export interface SocialStaffMember extends SocialMemberCard {
    status: SocialMemberStatus;
    suspendedUntil: Nullable<IsoDateTime>;
    isMinor: boolean;
    bio: Nullable<string>;
    followerCount: number;
    followingCount: number;
    postCount: number;
    warningCount: number;
    suspensionCount: number;
    reportCount: number;
    joinedAt: IsoDateTime;
    /** They asked that only people they know reach them until then, often a sign of a pile-on; null when they did not. */
    quietUntil: Nullable<IsoDateTime>;
}

export interface SocialStaffMemberDetail extends SocialStaffMember {
    /**
     * The member's identity user id, which identity's member routes take (`POST /users/:userId/two-factor/reset`).
     * On the detail only: a list of members has no use for it, and staff act on one member at a time.
     */
    userId: UUID;
    notices: SocialStaffNotice[];
}

export interface SocialStaffNotice extends SocialNotice {
    caseId: UUID;
    moderatorUserId: UUID;
    note: Nullable<string>;
}

export interface SanctionSocialMemberRequest {
    decision: SocialCaseDecision.SUSPEND | SocialCaseDecision.BAN;
    reason: SocialModerationReason;
    note?: Nullable<string>;
    suspendDays?: Nullable<number>;
}

export interface SocialStaffAppeal {
    id: UUID;
    status: SocialAppealStatus;
    statement: string;
    member: Nullable<SocialMemberCard>;
    notice: SocialStaffNotice;
    /** The moderator who made the decision cannot answer this appeal. */
    canDecide: boolean;
    createdAt: IsoDateTime;
    answeredAt: Nullable<IsoDateTime>;
    answerNote: Nullable<string>;
}

export interface DecideSocialAppealRequest {
    status: SocialAppealStatus.UPHELD | SocialAppealStatus.REVERSED;
    note?: Nullable<string>;
}

export interface SocialModerationOverview {
    openCases: number;
    urgentCases: number;
    pendingAppeals: number;
    oldestOpenAt: Nullable<IsoDateTime>;
    resolvedLast7Days: number;
    reportsLast7Days: number;
    membersTotal: number;
    membersLast7Days: number;
    postsLast7Days: number;
    restrictedMembers: number;
    reportsByReason: SocialReasonCount[];
    reportsByDay: SocialDayCount[];
}

export interface SocialReasonCount {
    reason: SocialReportReason;
    count: number;
}

export interface SocialDayCount {
    day: string;
    count: number;
}

/** One line of the record of what staff looked at and did. */
export interface SocialStaffAuditEntry {
    id: UUID;
    staffUserId: UUID;
    action: string;
    caseId: Nullable<UUID>;
    memberId: Nullable<UUID>;
    createdAt: IsoDateTime;
}
