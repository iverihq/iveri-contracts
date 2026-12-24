import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { CreatorText } from './creator-text.type.js';

/** One level of monthly support. `GET /levels` answers `CreatorLevel[]`, the smallest amount first. */
export interface CreatorLevel {
    id: UUID;
    name: CreatorText;
    benefit: CreatorText;
    amountMinor: number;
    /** Switched off, nobody new can choose it. Whoever has it keeps it at their price. */
    isOpen: boolean;
    memberCount: number;
}

/** `POST /levels` and `PUT /levels/:id`. A new amount is for new supporters only. */
export interface SaveCreatorLevelRequest {
    name: CreatorText;
    benefit: CreatorText;
    amountMinor: number;
    isOpen: boolean;
}

export enum CreatorMembershipState {
    /** The first payment is not confirmed yet. */
    PENDING = 'pending',
    ACTIVE = 'active',
    /** A monthly payment did not go through and is tried again. */
    OVERDUE = 'overdue',
    /** Nothing more is taken; the benefits stay until `endsAt`. */
    CANCELLED = 'cancelled',
    ENDED = 'ended',
}

/** `GET /members?cursor=`. The supporter's email is never shown to the creator. */
export interface CreatorMember {
    id: UUID;
    viewerName: Nullable<string>;
    levelName: CreatorText;
    amountMinor: number;
    state: CreatorMembershipState;
    since: IsoDateTime;
    paidMonths: number;
}

export type CreatorMembers = CursorPage<CreatorMember>;
