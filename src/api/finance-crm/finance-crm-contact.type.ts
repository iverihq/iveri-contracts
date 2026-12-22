import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** One of a client company's own people: whom papers are asked from, and who may open the client's page. */
export interface FinanceCrmContact {
    id: UUID;
    clientId: UUID;
    name: string;

    /** What they do at the company, as staff wrote it. */
    jobTitle: Nullable<string>;
    email: Nullable<string>;
    phone: Nullable<string>;

    /** The language they are written to in. */
    localeCode: string;

    /** Whether requests and their reminders are emailed to them. */
    isAskedForPapers: boolean;

    /** Whether they read on the client's page what the company owes the firm, and are emailed when a payment is late. */
    seesFees: boolean;

    /** Whether somebody with this address, confirmed, has opened the client's page. */
    hasAccount: boolean;

    /** When they were last sent the invitation to the client's page. */
    invitedAt: Nullable<IsoDateTime>;

    updatedAt: IsoDateTime;
}

/** `GET /clients/:id/contacts`. */
export interface FinanceCrmContacts {
    items: FinanceCrmContact[];
}

/**
 * `POST /clients/:id/contacts` and `PUT /clients/:id/contacts/:contactId`. Changing the address takes away the access
 * the old one had, at once.
 */
export interface SaveFinanceCrmContactBody {
    name: string;
    jobTitle?: Nullable<string>;
    email?: Nullable<string>;
    phone?: Nullable<string>;
    localeCode: string;
    isAskedForPapers: boolean;

    /** Left out leaves it alone, and off for a new person. Changing it is only for whoever may manage fees. */
    seesFees?: boolean;
}
