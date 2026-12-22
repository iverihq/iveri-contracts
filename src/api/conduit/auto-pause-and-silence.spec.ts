import { describe, expect, it } from 'vitest';

import {
    DEFAULT_AUTO_PAUSE_FAILURES,
    MAX_AUTO_PAUSE_FAILURES,
    MIN_AUTO_PAUSE_FAILURES,
} from './destination-auto-pause.type.js';
import { LONGEST_GAP_SAMPLE, MAX_QUIET_AFTER_HOURS } from './endpoint-silence.type.js';

describe('a destination that pauses itself, and an endpoint that goes silent', () => {
    it('offers a number of failures it accepts, and never pauses on a single one', () => {
        expect(MIN_AUTO_PAUSE_FAILURES).toBeGreaterThan(1);
        expect(DEFAULT_AUTO_PAUSE_FAILURES).toBeGreaterThanOrEqual(MIN_AUTO_PAUSE_FAILURES);
        expect(DEFAULT_AUTO_PAUSE_FAILURES).toBeLessThanOrEqual(MAX_AUTO_PAUSE_FAILURES);
    });

    it('waits for no more than thirty days', () => {
        expect(MAX_QUIET_AFTER_HOURS).toBe(720);
        expect(LONGEST_GAP_SAMPLE).toBe(5_000);
    });
});
