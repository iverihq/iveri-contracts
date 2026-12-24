import type {
    AskCreatorRefundRequest,
    GiveCreatorGiftRequest,
    ReportCreatorChannelRequest,
    StartCreatorMembershipRequest,
} from '../creator-public.type.js';

/**
 * What `creator-web-bff` takes for the viewer's pages. The slug or the token is in the body, because servers, proxies and
 * error reports write addresses down. Each answers what `creator-api` answers.
 */

/** `POST /api/v1/site/channel`. Answers `CreatorPublicChannel`. */
export interface CreatorWebChannelRequest {
    slug: string;
}

/** `POST /api/v1/site/gift/start`. Answers `CreatorCheckout`. */
export interface CreatorWebGiveRequest extends GiveCreatorGiftRequest {
    slug: string;
}

/** `POST /api/v1/site/membership/start`. Answers `CreatorCheckout`. */
export interface CreatorWebStartMembershipRequest extends StartCreatorMembershipRequest {
    slug: string;
}

/**
 * `POST /api/v1/site/gift` answers `CreatorViewerGift`, `POST /api/v1/site/membership` and `POST /api/v1/site/membership/cancel`
 * `CreatorViewerMembership`, `POST /api/v1/site/screen` `CreatorScreen`.
 */
export interface CreatorWebTokenRequest {
    token: string;
}

/** `POST /api/v1/site/gift/refund`. Answers `CreatorViewerGift`. */
export interface CreatorWebRefundRequest extends AskCreatorRefundRequest {
    token: string;
}

/** `POST /api/v1/site/report`. Answers 204. */
export interface CreatorWebReportRequest extends ReportCreatorChannelRequest {
    slug: string;
}

/** `GET /api/v1/site/settings`. Answered by the BFF itself, also while `creator-api` is down. */
export interface CreatorWebSettings {
    /** True while payments run on the test provider and no money moves. The pages then say so and cannot hide it. */
    paymentsAreTrial: boolean;
}
