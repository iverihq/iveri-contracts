import type { SocialMemberCard } from './social-member.type.js';

/** Somebody the author says is in a post's photographs or video. */
export interface SocialPostPerson {
    member: SocialMemberCard;
    /**
     * Whether others read the name there: the person agreed and still follows the author. Only the author ever
     * receives somebody with `false`, and it never says whether they have not answered or said no.
     */
    isShown: boolean;
}
