import { describe, expect, it } from 'vitest';

import { SmsBackofficeViewGap } from '../index.js';

describe('sms backoffice views', () => {
    it('keeps the gap words sms-backoffice-web translates', () => {
        expect(Object.values(SmsBackofficeViewGap)).toEqual(['unavailable', 'not-allowed']);
    });
});
