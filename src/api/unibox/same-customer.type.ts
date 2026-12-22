import type { UUID } from '../../type/uuid.type.js';

import type { ChannelPlatform } from './channel-platform.enum.js';
import type { Contact } from './contact.type.js';
import type { Conversation } from './conversation.type.js';

/** The most contacts that may be joined as one customer. */
export const SAME_CUSTOMER_MAX_CONTACTS = 10;

/** The most other conversations shown beside a thread. */
export const CUSTOMER_CONVERSATIONS_LIMIT = 50;

/** A contact somebody joined to another as the same person, with enough to name it. */
export interface CustomerContact {
    id: UUID;
    displayName: string;
    /** Where this contact writes from. Empty for one added by hand. */
    platforms: ChannelPlatform[];
}

/** `GET /api/v1/conversations/:id/customer`: everywhere else the person in this thread writes from. */
export interface ConversationCustomer {
    /** This conversation's contact first, then the ones joined to it by name. */
    contacts: CustomerContact[];

    /**
     * The customer's other conversations, on a joined contact or on another channel of the same one. The newest message
     * first, at most {@link CUSTOMER_CONVERSATIONS_LIMIT}.
     */
    conversations: Conversation[];
}

/** What a suggested contact has in common with this one. */
export enum SameCustomerMatch {
    /** The last nine digits of the phone, a WhatsApp number included. */
    PHONE = 'phone',
    EMAIL = 'email',
}

export interface SameCustomerSuggestion {
    contact: Contact;
    matches: SameCustomerMatch[];
}

/**
 * `GET /api/v1/contacts/:id/same-customer/suggestions`: contacts that look like the same person and are not joined to this
 * one. Only a suggestion: a family shares a phone, so somebody decides.
 */
export interface SameCustomerSuggestions {
    items: SameCustomerSuggestion[];
}

/*
 * `PUT /api/v1/contacts/:id/same-customer/:otherContactId` joins two contacts, and everybody each is already joined to.
 * `DELETE /api/v1/contacts/:id/same-customer` takes one out and leaves the others joined. Both answer the `Contact` and
 * are safe to repeat. Contacts are joined, never merged: each keeps its own name, notes and conversations, so a mistake
 * is undone in one press.
 */
