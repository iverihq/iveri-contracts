import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

/**
 * A member's private calendar address: their booked classes and personal sessions, which any calendar app (Google,
 * Apple, Outlook) can subscribe to. The address itself is the credential and is shown once, when it is made.
 */
export interface GymCalendarFeed {
    /** The language class names are written in. */
    locale: string;
    createdAt: IsoDateTime;
    /** When a calendar app last fetched it, so a member can tell whether their subscription works. */
    lastReadAt: Nullable<IsoDateTime>;
}

/** The member's address, or null while they have none. */
export interface GymMyCalendarFeed {
    feed: Nullable<GymCalendarFeed>;
}

/** A new address, which replaces any earlier one: the old address stops working at once. */
export interface GymCalendarFeedCreated extends GymCalendarFeed {
    /** Relative to the root the client reads through, such as `calendar-feeds/<secret>/calendar.ics`. */
    path: string;
}

export interface CreateGymCalendarFeedRequest {
    /** `en`, `ka`, `ru`… The language the feed's class names are written in. */
    locale: string;
}
