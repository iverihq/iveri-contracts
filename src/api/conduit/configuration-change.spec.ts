import { describe, expect, it } from 'vitest';

import { ConfigurationAction } from './configuration-action.enum.js';
import { ConfigurationSubject } from './configuration-subject.enum.js';

describe('the log of changes', () => {
    it('keeps the values that are stored', () => {
        expect(Object.values(ConfigurationSubject)).toEqual([
            'endpoint',
            'provider',
            'destination',
            'route',
            'connector',
            'connection',
            'program',
        ]);
        expect(Object.values(ConfigurationAction)).toEqual([
            'created',
            'updated',
            'deleted',
            'paused',
            'resumed',
            'stopped',
        ]);
    });
});
