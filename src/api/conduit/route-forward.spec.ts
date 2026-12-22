import { describe, expect, it } from 'vitest';

import { MAX_REDRIVE_PER_MINUTE } from './delivery.type.js';
import { RouteForwardRefusalReason } from './route-forward-refusal-reason.enum.js';
import { MAX_FORWARD_BATCH, MAX_FORWARD_PER_MINUTE } from './route-forward.type.js';

describe('forwarding stored webhooks', () => {
    it('keeps the refusal reasons a client translates', () => {
        expect(Object.values(RouteForwardRefusalReason)).toEqual([
            'route-inactive',
            'no-active-destination',
            'nothing-to-send',
            'inspect-only',
        ]);
    });

    it('asks no more of a receiver than a bulk redrive does', () => {
        expect(MAX_FORWARD_PER_MINUTE).toBe(MAX_REDRIVE_PER_MINUTE);
        expect(MAX_FORWARD_BATCH).toBe(1_000);
    });
});
