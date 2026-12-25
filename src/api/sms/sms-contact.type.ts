import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** Whether marketing may be sent to somebody. The record behind it is kept apart from the contact. */
export enum SmsConsentState {
    /** Nobody wrote down an agreement, so no marketing. */
    NONE = 'none',
    GIVEN = 'given',
    /** They stopped it themselves, or the company wrote down that they did. */
    STOPPED = 'stopped',
}

/** Where an agreement came from. */
export enum SmsConsentSource {
    /** Signed or ticked on paper. */
    PAPER = 'paper',
    WEBSITE = 'website',
    /** Said in person or by phone. */
    SPOKEN = 'spoken',
    /** Given in another program of the company. */
    OTHER_SYSTEM = 'other-system',
    API = 'api',
    /** The person ticked the box on one of the company's forms and proved the number with a code. */
    FORM = 'form',
}

export enum SmsConsentEventKind {
    GIVEN = 'given',
    STOPPED = 'stopped',
}

export interface SmsContact {
    id: UUID;
    number: string;
    firstName: Nullable<string>;
    lastName: Nullable<string>;
    note: Nullable<string>;
    fields: Record<string, string>;
    /** `12-23`: a day and a month, never a year. */
    birthday: Nullable<string>;
    /** Dates the company keeps, by its own names: `{ 'insurance ends': '2027-03-01' }`. For automatic messages, and inside a text. */
    dates: Record<string, string>;
    groups: SmsContactGroupRef[];
    consent: SmsConsentState;
    consentAt: Nullable<IsoDateTime>;
    /** Since when messages do not arrive at the number (`MESSAGING_UNREACHED`), and adverts leave it out. Null for everybody else. */
    unreachedSince?: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

export interface SmsContactGroupRef {
    id: UUID;
    name: string;
}

export interface SmsContactGroup extends SmsContactGroupRef {
    contactCount: number;
    /** How many of them marketing may be sent to. */
    consentCount: number;
    createdAt: IsoDateTime;
}

export interface SmsContactGroups {
    items: SmsContactGroup[];
}

export interface SaveSmsContactGroupRequest {
    name: string;
}

/** `GET /contacts`. */
export interface SmsContactsQuery {
    groupId?: UUID;
    consent?: SmsConsentState;
    /** Only those whom messages do not reach any more. */
    isUnreached?: boolean;
    limit?: number;
    offset?: number;
}

/** `POST /contacts/search`, answered with the same page. In the body, because servers log addresses. */
export interface SearchSmsContactsRequest extends SmsContactsQuery {
    /** Part of a name, or a whole number. */
    search: string;
}

export type SmsContactsPage = Paginated<SmsContact>;

/**
 * `POST /contacts/unreached/try-again`. Adverts go to them again until messages have failed as often once more. Without
 * `contactIds`, everybody whom messages do not reach.
 */
export interface TryUnreachedSmsContactsRequest {
    contactIds?: UUID[];
}

export interface TriedUnreachedSmsContacts {
    contactCount: number;
}

/** An agreement being written down. */
export interface RecordSmsConsentRequest {
    source: SmsConsentSource;
    /** The words the person agreed to. */
    wording: string;
    /** When they agreed. Never in the future. */
    givenAt: IsoDateTime;
}

/** `POST /contacts` and `PUT /contacts/:id`. */
export interface SaveSmsContactRequest {
    number: string;
    firstName?: string;
    lastName?: string;
    note?: string;
    fields?: Record<string, string>;
    birthday?: Nullable<string>;
    /** At most `SMS_LIMITS.contactDates`. A name is used either by a date or by a field. Omitted, left as they are. */
    dates?: Record<string, string>;
    groupIds?: UUID[];
    /** Only when adding. Later an agreement is written down on its own. */
    consent?: RecordSmsConsentRequest;
}

/** One line of the proof. Never changed or removed with the contact. */
export interface SmsConsentEvent {
    id: UUID;
    kind: SmsConsentEventKind;
    source: Nullable<SmsConsentSource>;
    wording: Nullable<string>;
    happenedAt: IsoDateTime;
    /** Null when the person did it themselves. */
    recordedByUserId: Nullable<UUID>;
    /** Where it was given, for `form`. */
    form: Nullable<{ title: string; placeName: string }>;
    createdAt: IsoDateTime;
}

/** `GET /contacts/:id/consent`. Newest first. */
export interface SmsConsentHistory {
    items: SmsConsentEvent[];
}

/** One `POST /contacts/export`, which answers the CSV itself. Who took people's numbers out, and when. */
export interface SmsContactExport {
    id: UUID;
    contactCount: number;
    requestedByUserId: Nullable<UUID>;
    createdAt: IsoDateTime;
}

/** `GET /contacts/exports`. Newest first. */
export interface SmsContactExports {
    items: SmsContactExport[];
}
