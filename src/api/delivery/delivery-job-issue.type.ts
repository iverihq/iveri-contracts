import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DeliveryBoardJob } from './delivery-admin.type.js';
import type { DeliveryJobIssueKind } from './delivery-job-issue-kind.enum.js';
import type { DeliveryJobIssueStatus } from './delivery-job-issue-status.enum.js';

/**
 * A problem a sender reported about one of their deliveries, one per delivery (`GET|POST /jobs/:jobId/issue`). The note
 * and the reply are null when nobody wrote one, and once the job is past its location retention window.
 */
export interface DeliveryJobIssue {
    id: UUID;
    jobId: UUID;
    kind: DeliveryJobIssueKind;
    note: Nullable<string>;
    status: DeliveryJobIssueStatus;
    createdAt: IsoDateTime;
    resolvedAt: Nullable<IsoDateTime>;
    /** What the company wrote back when it resolved it. */
    reply: Nullable<string>;
}

/** `POST /jobs/:jobId/issue`: what the sender reports. */
export interface ReportDeliveryJobIssueRequest {
    kind: DeliveryJobIssueKind;
    note?: string;
}

/**
 * `POST /company/issues/:issueId/resolve`: an optional line the sender reads. Resolving one already resolved changes
 * nothing, the reply included.
 */
export interface ResolveDeliveryJobIssueRequest {
    reply?: string;
}

/** A problem as the company sees it, with the delivery it is about. */
export interface DeliveryCompanyJobIssue extends DeliveryJobIssue {
    job: DeliveryBoardJob;
}

/** `GET /company/issues?status=&limit=&offset=`: open ones oldest first, resolved ones newest first. */
export type DeliveryCompanyJobIssuesPage = Paginated<DeliveryCompanyJobIssue>;
