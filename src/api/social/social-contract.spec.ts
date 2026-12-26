import { describe, expect, it } from 'vitest';

import {
    SOCIAL_DAY_PHOTO_SIZES,
    SOCIAL_HANDLE_PATTERN,
    SOCIAL_LIMITS,
    SOCIAL_MUTED_WORD_DAYS,
    SocialActivityKind,
    SocialAppViewGap,
    SocialCaseDecision,
    SocialCommentAudience,
    SocialCoverSource,
    SocialFollowState,
    SocialMemberStatus,
    SocialNamingState,
    SocialNoticeAudience,
    SocialPollOutcome,
    SocialPostAudience,
    SocialModerationReason,
    SocialReportReason,
    SocialRefusal,
    SocialReportTarget,
    SocialScheduledPostProblem,
    SocialScheduledPostStatus,
    SocialVideoState,
    SocialWebViewGap,
    type CreateSocialPostRequest,
    type MuteSocialWordRequest,
    type SaveSocialPostRequest,
    type ScheduleSocialPostRequest,
    type UpdateSocialPostRequest,
} from './index.js';

describe('social contract', () => {
    it('keeps the member status wire values', () => {
        expect(Object.values(SocialMemberStatus)).toEqual(['active', 'suspended', 'banned', 'deleting']);
    });

    it('keeps the follow states', () => {
        expect(Object.values(SocialFollowState)).toEqual(['none', 'requested', 'following']);
    });

    it("keeps the social app's view gap wire values", () => {
        expect(Object.values(SocialAppViewGap)).toEqual([
            'unavailable',
            'not-allowed',
            'not-configured',
            'profile-missing',
        ]);
    });

    it('keeps the kinds of thing that can be reported', () => {
        expect(Object.values(SocialReportTarget)).toEqual(['post', 'comment', 'story', 'member']);
    });

    it('keeps the sizes a kept day photograph is asked for in', () => {
        expect(SOCIAL_DAY_PHOTO_SIZES).toEqual(['small', 'medium', 'large']);
    });

    it('keeps the decisions a moderator has', () => {
        expect(Object.values(SocialCaseDecision)).toEqual(['dismiss', 'cover', 'remove', 'warn', 'suspend', 'ban']);
    });

    it('offers a moderator every rule a member can report', () => {
        // A reason a member can pick and a moderator cannot name would have no way to be upheld.
        expect(Object.values(SocialModerationReason).sort()).toEqual(Object.values(SocialReportReason).sort());
    });

    it('keeps a moderation notice in the activity kinds', () => {
        expect(Object.values(SocialActivityKind)).toContain('moderation-notice');
    });

    it('keeps a closed poll in the activity kinds, and how one ends', () => {
        expect(Object.values(SocialActivityKind)).toContain('poll-closed');
        expect(Object.values(SocialPollOutcome)).toEqual(['leader', 'tie', 'no-votes']);
    });

    it('keeps the line for somebody who posted, and what being told needs', () => {
        expect(Object.values(SocialActivityKind)).toContain('member-posted');
        expect(Object.values(SocialRefusal)).toContain('not-following');
    });

    it('keeps how long a comment may be corrected, and the refusal after it', () => {
        expect(SOCIAL_LIMITS.COMMENT_EDIT_MINUTES).toBe(15);
        expect(Object.values(SocialRefusal)).toContain('comment-edit-closed');
    });

    it('keeps the video states', () => {
        expect(Object.values(SocialVideoState)).toEqual(['processing', 'ready', 'failed']);
    });

    it('keeps a poll between two and four answers, open from an hour to a week', () => {
        expect([SOCIAL_LIMITS.POLL_OPTIONS_MIN, SOCIAL_LIMITS.POLL_OPTIONS_MAX]).toEqual([2, 4]);
        expect([SOCIAL_LIMITS.POLL_HOURS_MIN, SOCIAL_LIMITS.POLL_HOURS_DEFAULT, SOCIAL_LIMITS.POLL_HOURS_MAX]).toEqual([
            1, 24, 168,
        ]);
    });

    it('keeps the poll refusals', () => {
        expect(Object.values(SocialRefusal)).toEqual(
            expect.arrayContaining(['poll-with-media', 'poll-closed', 'poll-already-voted', 'poll-own']),
        );
    });

    it('keeps who may comment, and the refusals for comments and pins', () => {
        expect(Object.values(SocialCommentAudience)).toEqual(['everyone', 'followers', 'following']);
        expect(Object.values(SocialRefusal)).toEqual(expect.arrayContaining(['comments-limited', 'pin-limit']));
        expect(SOCIAL_LIMITS.PINNED_POSTS_MAX).toBe(3);
    });

    it('lets one post choose who may comment, and go back to the setting for all posts', () => {
        const create: CreateSocialPostRequest = { caption: 'Hi', commentAudience: SocialCommentAudience.FOLLOWERS };
        const reset: UpdateSocialPostRequest = { commentAudience: null };

        expect(create.commentAudience).toBe('followers');
        expect(reset.commentAudience).toBeNull();
    });

    it('keeps the limits on hidden words', () => {
        expect(SOCIAL_LIMITS.HIDDEN_WORDS_MAX).toBe(50);
        expect(SOCIAL_LIMITS.HIDDEN_WORD_MAX).toBe(40);
    });

    it('keeps saved collections, their refusals and limits, and the words search', () => {
        const move: SaveSocialPostRequest = { collectionId: null };

        expect(move.collectionId).toBeNull();
        expect(Object.values(SocialRefusal)).toEqual(
            expect.arrayContaining(['collection-limit', 'collection-name-taken']),
        );
        expect([SOCIAL_LIMITS.SAVED_COLLECTIONS_MAX, SOCIAL_LIMITS.SAVED_COLLECTION_NAME_MAX]).toEqual([50, 40]);
        expect([SOCIAL_LIMITS.POST_SEARCH_MIN, SOCIAL_LIMITS.POST_SEARCH_MAX]).toEqual([3, 60]);
    });

    it('keeps muted words, their refusal and limits, and how many suggestions a writer is offered', () => {
        const forAWeek: MuteSocialWordRequest = { word: 'football', days: 7 };

        expect(forAWeek.days).toBe(7);
        expect(Object.values(SocialRefusal)).toContain('muted-word-limit');
        expect([SOCIAL_LIMITS.MUTED_WORDS_MAX, SOCIAL_LIMITS.MUTED_WORD_MAX]).toEqual([50, 40]);
        expect(Math.max(...SOCIAL_MUTED_WORD_DAYS)).toBeLessThanOrEqual(SOCIAL_LIMITS.MUTED_WORD_DAYS_MAX);
        expect(SOCIAL_LIMITS.COMPOSE_SUGGESTIONS_MAX).toBe(6);
    });

    it('keeps sharing a post: what it asks for, its refusals and the line its author reads', () => {
        const share: CreateSocialPostRequest = {
            caption: 'Look at this',
            sharedPostId: '3f0c1a52-7a3e-4a52-9d0f-0a4c2f5b7d11',
        };

        expect(share.sharedPostId).toBeDefined();
        expect(Object.values(SocialActivityKind)).toContain('post-shared');
        expect(Object.values(SocialRefusal)).toEqual(
            expect.arrayContaining(['share-with-media', 'share-needs-words', 'share-not-allowed']),
        );
    });

    it('keeps when a visit to the Yard ends, and how many new posts are counted', () => {
        expect([SOCIAL_LIMITS.YARD_VISIT_GAP_MINUTES, SOCIAL_LIMITS.YARD_NEW_POSTS_MAX]).toEqual([30, 20]);
    });

    it('keeps a post published later: its states, why one was not, its refusals and its limits', () => {
        const later: ScheduleSocialPostRequest = { publishAt: '2026-12-24T18:00:00.000Z', caption: 'Tomorrow' };

        expect(later.publishAt).toBeDefined();
        expect(Object.values(SocialScheduledPostStatus)).toEqual(['waiting', 'not-published']);
        expect(Object.values(SocialScheduledPostProblem)).toEqual(['account-restricted', 'media-gone', 'failed']);
        expect(Object.values(SocialActivityKind)).toContain('post-not-published');
        expect(Object.values(SocialRefusal)).toEqual(
            expect.arrayContaining(['scheduled-post-limit', 'schedule-time-invalid']),
        );
        expect([SOCIAL_LIMITS.SCHEDULED_POSTS_MAX, SOCIAL_LIMITS.SCHEDULED_POST_KEPT_DAYS]).toEqual([20, 7]);
        expect([SOCIAL_LIMITS.SCHEDULE_MINUTES_MIN, SOCIAL_LIMITS.SCHEDULE_DAYS_MAX]).toEqual([5, 30]);
    });

    it('names the refusal and the limits of unfinished posts and of a quiet time', () => {
        expect(Object.values(SocialRefusal)).toContain('draft-limit');
        expect(SOCIAL_LIMITS.POST_DRAFTS_MAX).toBe(20);
        expect(SOCIAL_LIMITS.QUIET_TIME_DAYS).toEqual([1, 3, 7]);
    });

    it('keeps who a post is for, and the refusals and limit of a circle', () => {
        const forAFew: CreateSocialPostRequest = { caption: 'At ours at eight', audience: SocialPostAudience.CIRCLE };

        expect(forAFew.audience).toBe('circle');
        expect(Object.values(SocialPostAudience)).toEqual(['everyone', 'circle']);
        expect(Object.values(SocialRefusal)).toEqual(expect.arrayContaining(['not-a-follower', 'circle-limit']));
        expect(SOCIAL_LIMITS.CIRCLE_MAX).toBe(150);
    });

    it('keeps who can be named in a photograph, what they answered and the line that asks them', () => {
        expect(Object.values(SocialNamingState)).toEqual(['asked', 'shown', 'hidden']);
        expect(SocialActivityKind.NAMED_IN_PHOTO).toBe('named-in-photo');
        expect(SocialRefusal.PEOPLE_NEED_MEDIA).toBe('people-need-media');
        expect(SocialRefusal.PERSON_NOT_NAMEABLE).toBe('person-not-nameable');
        expect(SOCIAL_LIMITS.POST_PEOPLE_MAX).toBe(10);
    });

    it('keeps whose acts a member may choose to be told about', () => {
        expect(Object.values(SocialNoticeAudience)).toEqual(['everyone', 'following', 'nobody']);
    });

    it('keeps who can cover a photograph, and when one cannot be', () => {
        const uncover: UpdateSocialPostRequest = { isCovered: false };

        expect(uncover.isCovered).toBe(false);
        expect(Object.values(SocialCoverSource)).toEqual(['author', 'staff']);
        expect(Object.values(SocialRefusal)).toEqual(
            expect.arrayContaining(['cover-needs-media', 'cover-by-staff', 'cover-not-possible']),
        );
    });

    it.each(['ana', 'ana.k', 'a_b', 'nino2024', 'a1b'])('accepts the handle %s', (handle) => {
        expect(SOCIAL_HANDLE_PATTERN.test(handle)).toBe(true);
    });

    // A Cyrillic letter drawn the same as a Latin one is how a handle impersonates somebody.
    it.each(['аna', 'ANA', '.ana', 'ana.', 'a na', 'ნინო'])('refuses the handle %s', (handle) => {
        expect(SOCIAL_HANDLE_PATTERN.test(handle)).toBe(false);
    });

    it('keeps the reasons a part of a website screen can be missing', () => {
        expect(Object.values(SocialWebViewGap)).toEqual(['unavailable', 'not-allowed']);
    });
});
