import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * A named collection a member sorts their saved posts into. Like saving itself, it is theirs alone: nobody
 * else, staff included, is ever shown that one exists. A saved post sits in at most one collection.
 */
export interface SocialSavedCollection {
    id: UUID;
    name: string;
    /** The saved posts in it that this member may still see, as the list of it would show them. */
    postCount: number;
    createdAt: IsoDateTime;
}

/** A name is 1 to `SOCIAL_LIMITS.SAVED_COLLECTION_NAME_MAX` characters, unique among one member's ignoring case. */
export interface CreateSocialSavedCollectionRequest {
    name: string;
}

export interface UpdateSocialSavedCollectionRequest {
    name: string;
}

/**
 * The body of saving a post, which may be left out. Without `collectionId` a post already saved keeps its
 * collection; with it, the post goes into that collection, or into none for null.
 */
export interface SaveSocialPostRequest {
    collectionId?: Nullable<UUID>;
}
