import type { Nullable } from '../../../type/nil.type.js';

/**
 * One part of a Kvali screen view: the data, or the gap that stood in for it. A part that failed leaves the rest of
 * the screen drawn, as every Iveri BFF does.
 */
export interface ParcelViewPart<TData, TGap extends string> {
    data: Nullable<TData>;
    gap: Nullable<TGap>;
}
