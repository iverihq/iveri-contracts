import { describe, expect, it } from 'vitest';

import { ConnectionRefusalReason } from './connection-refusal-reason.enum.js';
import { DestinationRefusalReason } from './destination-refusal-reason.enum.js';

describe('pausing a connection', () => {
    it('refuses with reasons a client can tell from a destination’s', () => {
        const ofADestination: string[] = Object.values(DestinationRefusalReason);

        expect(Object.values(ConnectionRefusalReason).filter((reason) => ofADestination.includes(reason))).toEqual([]);
    });
});
