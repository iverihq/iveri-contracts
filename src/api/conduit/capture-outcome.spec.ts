import { describe, expect, it } from 'vitest';

import { CaptureOutcome } from './capture-outcome.enum.js';
import { CAPTURE_SEARCH_MAX_LENGTH, CAPTURE_SEARCH_MIN_LENGTH } from './capture.type.js';

describe('what became of a captured request', () => {
    it('keeps the values a client translates', () => {
        expect(Object.values(CaptureOutcome)).toEqual(['delivered', 'waiting', 'failed', 'cancelled', 'not-passed-on']);
    });

    it('looks for texts long enough to tell requests apart', () => {
        expect([CAPTURE_SEARCH_MIN_LENGTH, CAPTURE_SEARCH_MAX_LENGTH]).toEqual([3, 200]);
    });
});
