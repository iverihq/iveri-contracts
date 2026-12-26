import type { CursorPage } from '../../type/cursor-page.type.js';
import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** The sizes a kept photograph is served in: 320, 800 and 1600 wide. */
export const SOCIAL_DAY_PHOTO_SIZES = ['small', 'medium', 'large'] as const;

export type SocialDayPhotoSize = (typeof SOCIAL_DAY_PHOTO_SIZES)[number];

/**
 * A photograph of a day that is over, kept for the member who put it up and for nobody else.
 *
 * **It carries no address.** `GET /me/day-photos/:id/image?size=` sends the bytes and asks whose it is every time, so
 * there is no link that would open it for somebody else.
 */
export interface SocialDayPhoto {
    id: UUID;
    width: number;
    height: number;
    /** A solid colour to paint while the photograph loads. */
    placeholderColor: string;
    altText: Nullable<string>;
    caption: Nullable<string>;
    /** When it was put up. */
    takenAt: IsoDateTime;
}

/** The newest first. A client groups them by month in the reader's own time zone. */
export interface SocialDayPhotoPage extends CursorPage<SocialDayPhoto> {
    /** All that are kept, not only the ones on this page. */
    totalCount: number;
}
