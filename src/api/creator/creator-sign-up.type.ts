import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { CreatorChannelState } from './creator-channel.type.js';
import type { CreatorLocale } from './creator-text.type.js';

/**
 * Whether a new creator needs an invitation. It begins at `by-invitation`, and turning it back closes only new sign-ups:
 * whoever signed up before stays in.
 */
export enum CreatorSignUpMode {
    BY_INVITATION = 'by-invitation',
    OPEN = 'open',
}

/**
 * `GET /platform/sign-up`, and `PUT /platform/sign-up`, which answers the same. Reading needs `platform:backoffice:read`,
 * changing `creator:review:manage-any`, like everything under `/platform`.
 */
export interface CreatorSignUpSwitch {
    mode: CreatorSignUpMode;
    /** Null while nobody ever changed it. */
    changedBy: Nullable<UUID>;
    changedAt: Nullable<IsoDateTime>;
}

export interface ChangeCreatorSignUpRequest {
    mode: CreatorSignUpMode;
}

export enum CreatorInvitationState {
    /** Its link works. */
    OPEN = 'open',
    USED = 'used',
    WITHDRAWN = 'withdrawn',
    /** Its last day is over. Sending it again with a later day opens it again. */
    ENDED = 'ended',
}

/** How far the email with the latest link got. The link works whatever this says. */
export enum CreatorInvitationEmailState {
    WAITING = 'waiting',
    SENT = 'sent',
    /** It could not be handed over in two days and is not tried any more. */
    FAILED = 'failed',
}

export enum CreatorInvitationAction {
    CREATED = 'created',
    SENT_AGAIN = 'sent-again',
    WITHDRAWN = 'withdrawn',
}

/** `GET /platform/invitations?state=&search=&page=&limit=`, the newest first. `search` looks in the name and the email. */
export interface CreatorInvitation {
    id: UUID;
    email: string;
    name: string;
    /** The language of its email and of the page its link opens. */
    locale: CreatorLocale;
    /** `YYYY-MM-DD`: the last day the link works, on Tbilisi's clock. */
    endsOn: string;
    /** For Iveri's staff only. */
    note: Nullable<string>;
    state: CreatorInvitationState;
    emailState: CreatorInvitationEmailState;
    usedAt: Nullable<IsoDateTime>;
    /** The company it became. It gets no licence by itself. */
    tenantId: Nullable<UUID>;
    /** Null until that company began its channel. */
    channel: Nullable<{ id: UUID; slug: string; name: string; state: CreatorChannelState }>;
    /** What Iveri's staff did with it, the newest first. */
    history: { action: CreatorInvitationAction; doneBy: UUID; doneAt: IsoDateTime }[];
    createdAt: IsoDateTime;
}

export type CreatorInvitations = Paginated<CreatorInvitation>;

/** `POST /platform/invitations`. Answers `CreatorInvitationWithLink`. An address has one invitation that is not used or withdrawn. */
export interface CreateCreatorInvitationRequest {
    email: string;
    name: string;
    locale: CreatorLocale;
    /** Today or later, at most `CREATOR_INVITATION_MAX_DAYS` ahead. */
    endsOn: string;
    note?: string;
}

/**
 * `POST /platform/invitations/:id/send-again`, for one that is open or ended. The old link stops working at once. Answers
 * `CreatorInvitationWithLink`.
 *
 * `POST /platform/invitations/:id/withdraw` takes no body, is for an open one and answers `CreatorInvitation`.
 */
export interface SendCreatorInvitationAgainRequest {
    endsOn: string;
}

export interface CreatorInvitationWithLink extends CreatorInvitation {
    /** Shown now and never again: only sending it again makes another. It lets its holder sign up, so never in a log. */
    link: string;
}

/** `GET /public/sign-up`. */
export interface CreatorSignUp {
    mode: CreatorSignUpMode;
}

/**
 * `GET /public/sign-up/invitations/:token`. A link that is unknown, used, withdrawn or over is one 404
 * (`invitation-invalid`), which does not say which.
 */
export interface CreatorSignUpInvitation {
    email: string;
    name: string;
    locale: CreatorLocale;
    endsOn: string;
}

/**
 * `POST /public/sign-up`: a company in identity with this person as its owner. No channel yet, which its owner begins in the
 * panel. Answers `CreatorSignedUp`. Sending the same form again answers the same.
 */
export interface CreatorSignUpRequest {
    /** What the link carries. Without it only while everybody may sign up. */
    invitationToken?: string;
    /** Required without an invitation. With one it is left out: the address is the invitation's. */
    email?: string;
    /** Becomes the company's name. */
    channelName: string;
    /** `CREATOR_SIGN_UP_SLUG_PATTERN`. The word the company signs in with, and the address meant for its channel. */
    slug: string;
    firstName: string;
    lastName: string;
    /** `CREATOR_PASSWORD_MIN_LENGTH` to `CREATOR_PASSWORD_MAX_LENGTH` characters. Never in a log or an error. */
    password: string;
}

/** What the person signs in with, beside the password they chose. */
export interface CreatorSignedUp {
    workspace: string;
    email: string;
}
