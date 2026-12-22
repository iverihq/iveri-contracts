import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { MessagingTenantScope } from './messaging-message.type.js';
import type { MessagingOperator } from './messaging-operator.enum.js';
import type {
    MessagingSenderNameRouteState,
    MessagingSenderNameState,
    MessagingSenderNameTraffic,
} from './messaging-sender-name.enum.js';

export interface MessagingSenderNameRoute {
    operator: MessagingOperator;
    state: MessagingSenderNameRouteState;
    changedAt: Nullable<IsoDateTime>;
}

export interface MessagingSenderName {
    id: UUID;
    name: string;
    state: MessagingSenderNameState;
    /** Used when a message names none. One at most, and only an approved one. */
    isDefault: boolean;
    /** What the company said the name is for. */
    purpose: string;
    website: Nullable<string>;
    /** Why staff refused it or took it back. */
    reason: Nullable<string>;
    routes: MessagingSenderNameRoute[];
    askedAt: IsoDateTime;
    decidedAt: Nullable<IsoDateTime>;
}

/** `GET /sender-names`. Newest first. */
export interface MessagingSenderNames {
    items: MessagingSenderName[];
}

/** `POST /sender-names`. */
export interface AskMessagingSenderNameRequest extends MessagingTenantScope {
    name: string;
    purpose: string;
    website?: string;
}

/** What Iveri's staff see of a request. */
export interface MessagingSenderNameReview extends MessagingSenderName {
    tenantId: UUID;
    traffic: Nullable<MessagingSenderNameTraffic>;
    /** Other companies that hold or asked for the same name, whatever its capitals. */
    sameNameTenantIds: UUID[];
}

/** `GET /platform/sender-names`. Those waiting first, oldest first. */
export type MessagingSenderNameReviewsPage = Paginated<MessagingSenderNameReview>;

/** `POST /platform/sender-names/:id/approve`. */
export interface ApproveMessagingSenderNameRequest {
    traffic: MessagingSenderNameTraffic;
    /** Needed when another company holds the name. */
    allowShared?: boolean;
}

/** `POST /platform/sender-names/:id/refuse` and `…/revoke`. The company reads the reason. */
export interface RefuseMessagingSenderNameRequest {
    reason: string;
}

/** `PUT /platform/sender-names/:id/routes/:operator`. */
export interface SetMessagingSenderNameRouteRequest {
    state: MessagingSenderNameRouteState;
}
