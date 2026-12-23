import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { QueueFigures } from './queue-statistics.type.js';
import type { QueueText } from './queue-text.type.js';

/**
 * What Iveri's own staff see of the companies that use the queue: counts, and the names a company gave its places,
 * services and desks. **Never a visitor's name, a ticket or its link, a printed code or a screen's link.**
 *
 * Every route needs `platform:backoffice:read` and a token of Iveri's operator workspace.
 */
export interface QueueBackofficeCompany {
    /** `queue-api` holds no company's name: identity does. */
    tenantId: UUID;
    placeCount: number;
    /** Tickets taken today, each place on its own clock. */
    todayCount: number;
    /** Tickets taken in the last 30 days, today included. */
    last30DaysCount: number;
    /** When its first place was made. */
    since: IsoDateTime;
    /** The last day a ticket was taken, `YYYY-MM-DD` on the place's clock, or null when none ever was. */
    lastUsedOn: Nullable<string>;
}

/**
 * `GET /platform/companies?page=&limit=&tenantIds=`: every company with a place, the last used first. `tenantIds`
 * (comma-separated) keeps those alone, which is how a search by name works: identity finds the ids.
 */
export type QueueBackofficeCompanies = Paginated<QueueBackofficeCompany>;

export interface QueueBackofficeService {
    id: UUID;
    name: QueueText;
    letter: string;
    isActive: boolean;
}

export interface QueueBackofficeDesk {
    id: UUID;
    name: string;
    isOpen: boolean;
}

export interface QueueBackofficePlace {
    id: UUID;
    name: QueueText;
    address: Nullable<string>;
    timeZone: string;
    isPaused: boolean;
    waitingCount: number;
    services: QueueBackofficeService[];
    desks: QueueBackofficeDesk[];
    today: QueueFigures;
    last30Days: QueueFigures;
    createdAt: IsoDateTime;
}

/** `GET /platform/companies/:tenantId`. A company without a place is not found. */
export interface QueueBackofficeCompanyDetail {
    tenantId: UUID;
    places: QueueBackofficePlace[];
}
