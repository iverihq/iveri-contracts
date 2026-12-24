import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { CreatorText } from './creator-text.type.js';

/** Where a creator publishes. */
export enum CreatorPlatform {
    YOUTUBE = 'youtube',
    TIKTOK = 'tiktok',
    FACEBOOK = 'facebook',
    INSTAGRAM = 'instagram',
    TWITCH = 'twitch',
    KICK = 'kick',
    OTHER = 'other',
}

/** Only `live` takes money. */
export enum CreatorChannelState {
    DRAFT = 'draft',
    IN_REVIEW = 'in_review',
    LIVE = 'live',
    /** The creator takes a break. Monthly support that already runs goes on. */
    PAUSED = 'paused',
    /** Iveri stopped it. No money is taken, monthly payments included. */
    STOPPED = 'stopped',
}

/** What a channel still needs before it can be sent for a check. */
export enum CreatorChannelMissing {
    ABOUT = 'about',
    LINK = 'link',
    PAYOUT_ACCOUNT = 'payout-account',
    ADULT_CONFIRMATION = 'adult-confirmation',
}

export interface CreatorLink {
    platform: CreatorPlatform;
    url: string;
}

/**
 * `GET /channel` of `creator-api`. A company has one channel; a company without one is answered 404.
 *
 * `POST /channel/submit` sends it for a check, `POST /channel/pause` takes a break and `POST /channel/resume` ends it. No body;
 * each answers `CreatorChannel` and needs `creator:channel:manage`.
 */
export interface CreatorChannel {
    id: UUID;
    slug: string;
    name: string;
    about: CreatorText;
    links: CreatorLink[];
    avatarUrl: Nullable<string>;
    coverUrl: Nullable<string>;
    state: CreatorChannelState;
    missing: CreatorChannelMissing[];
    /** The words to put into the description of one linked channel, which proves it is the creator's. */
    proofCode: string;
    /** What Iveri wrote when it sent the channel back or stopped it. */
    reviewNote: Nullable<string>;
    /** Every message waits for a yes. Switched off, a message goes live by itself unless the filter holds it. */
    holdsMessages: boolean;
    /** Words the creator adds to the filter. */
    blockedWords: string[];
    createdAt: IsoDateTime;
}

/**
 * `PUT /channel/pictures/:kind` (multipart, one file) sets or replaces a picture and `DELETE` takes it away. Both answer
 * `CreatorChannel` and need `creator:channel:manage`.
 */
export enum CreatorPictureKind {
    AVATAR = 'avatar',
    COVER = 'cover',
}

/** `POST /channel` and `PUT /channel`. Both answer `CreatorChannel`. */
export interface SaveCreatorChannelRequest {
    slug: string;
    name: string;
    about: CreatorText;
    links: CreatorLink[];
    holdsMessages: boolean;
    blockedWords: string[];
    /** The creator says they are 18 or older. */
    isAdult: boolean;
}

/** `GET /channel/screen-link`, and `POST /channel/screen-link/replace`, after which the old address answers nothing. */
export interface CreatorScreenLink {
    /** For OBS and TikTok Live Studio. Whoever holds it sees the messages, so it is shown only on request. */
    screenUrl: string;
    /** The same messages in large letters, for a second phone. */
    phoneUrl: string;
}

/** `GET /payout-account` and `PUT /payout-account`. The number itself is never answered. */
export interface CreatorPayoutAccount {
    holderName: string;
    /** The last four digits. */
    ibanEnd: string;
    /** A changed number that is not used yet, and from when it is. */
    next: Nullable<{ holderName: string; ibanEnd: string; usedFrom: IsoDateTime }>;
}

export interface SaveCreatorPayoutAccountRequest {
    holderName: string;
    /** `CREATOR_IBAN_PATTERN`, without spaces. */
    iban: string;
}
