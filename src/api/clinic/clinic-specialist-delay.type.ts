import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

/**
 * How far behind a specialist is running at one branch today (`GET /locations/:id/delays`). It is only ever about the
 * branch's current day: the next day starts on time, and nothing keeps who was late before.
 */
export interface ClinicSpecialistDelay {
    staffMemberId: UUID;
    minutes: number;
    reportedAt: IsoDateTime;
}

/**
 * `PUT /locations/:id/delays/:staffMemberId`, which replaces what was said before; `DELETE` on the same address says they
 * are back on time. No visit changes its time.
 */
export interface SetClinicSpecialistDelayRequest {
    /** One of `CLINIC_DELAY_MINUTES_CHOICES`. */
    minutes: number;
}
