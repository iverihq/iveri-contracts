import { describe, expect, it } from 'vitest';

import { TAXI_RIDE_FAULTS, TAXI_RIDE_PRAISE, TaxiRideRemark } from './taxi-ride-remark.enum.js';

describe('Taxi ride remarks', () => {
    it('puts every remark on exactly one side, so no fault can reach a driver as praise', () => {
        expect([...TAXI_RIDE_PRAISE, ...TAXI_RIDE_FAULTS].sort()).toEqual(Object.values(TaxiRideRemark).sort());
    });
});
