import { describe, expect, it } from 'vitest';

import { ConduitProblemAlertMoment } from './problem-alert-moment.enum.js';
import { ConduitProblemKind } from './problem-kind.enum.js';

describe('problems', () => {
    it('keeps the values a client words and a receiver compares', () => {
        expect(Object.values(ConduitProblemKind)).toEqual([
            'destination-held',
            'deliveries-failed',
            'dispatches-failed',
            'endpoint-silent',
        ]);
        expect(Object.values(ConduitProblemAlertMoment)).toEqual(['started', 'ended']);
    });
});
