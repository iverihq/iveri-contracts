import { describe, expect, it } from 'vitest';

import { DestinationHealthState } from './destination-health-state.enum.js';
import { DESTINATION_HEALTH_WINDOW_HOURS } from './destination-health.type.js';
import { MAX_REPEAT_WINDOW_HOURS } from './repeat-filter.type.js';
import { RepeatKeySource } from './repeat-key-source.enum.js';

describe('repeat filters and destination health', () => {
    it('keeps the values a client translates', () => {
        expect(Object.values(RepeatKeySource)).toEqual(['header', 'body-field', 'whole-body']);
        expect(Object.values(DestinationHealthState)).toEqual(['no-attempts', 'healthy', 'unsteady', 'failing']);
    });

    it('recognises a repeat for no longer than a week', () => {
        expect(MAX_REPEAT_WINDOW_HOURS).toBe(168);
        expect(DESTINATION_HEALTH_WINDOW_HOURS).toEqual([24, 168]);
    });
});
