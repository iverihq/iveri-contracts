import { describe, expect, it } from 'vitest';

import {
    NOTIFICATION_OUTCOMES_MAX_KEYS,
    NotificationSmsMode,
    NotificationSmsProblem,
    NotificationSmsState,
} from './index.js';

describe('notification sms contract', () => {
    it('keeps the words a submission uses', () => {
        expect(Object.values(NotificationSmsMode)).toEqual(['else-email', 'and-email']);
    });

    it('keeps the words that are stored with a delivery and shown by products', () => {
        expect(Object.values(NotificationSmsState)).toEqual([
            'waiting',
            'sent',
            'arrived',
            'not-arrived',
            'unknown',
            'refused',
        ]);
        expect(Object.values(NotificationSmsProblem)).toEqual([
            'no-credits',
            'no-sender-name',
            'company-suspended',
            'number-unusable',
            'number-stopped',
            'operator-not-reached',
            'service-unavailable',
            'text-unavailable',
            'too-late',
        ]);
    });

    it('asks about a day of visits at once', () => {
        expect(NOTIFICATION_OUTCOMES_MAX_KEYS).toBe(100);
    });
});
