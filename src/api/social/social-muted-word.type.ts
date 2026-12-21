import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * A word or phrase a member would rather not read about. Somebody else's post whose words hold it, from the start of a
 * word and without regard to case, is left out of this member's Yard and Around. It is theirs alone: nobody else, staff
 * included, is ever shown that one exists, and nothing changes for the author of a post it leaves out.
 */
export interface SocialMutedWord {
    id: UUID;
    /** As it is kept and matched: lower case, single spaces. */
    word: string;
    /** When it stops by itself, or null for a word muted until it is removed. */
    expiresAt: Nullable<IsoDateTime>;
    createdAt: IsoDateTime;
}

/** Muting a word already muted gives it the new end. */
export interface MuteSocialWordRequest {
    /** 1 to `SOCIAL_LIMITS.MUTED_WORD_MAX` characters. */
    word: string;
    /** For how many whole days, 1 to `SOCIAL_LIMITS.MUTED_WORD_DAYS_MAX`. Left out or null, until it is removed. */
    days?: Nullable<number>;
}
