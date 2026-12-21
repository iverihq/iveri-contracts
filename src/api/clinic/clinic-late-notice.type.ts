/**
 * A client telling the clinic they will be late for a visit (`POST /me/appointments/:id/late`). Saying it again replaces
 * the last one; `DELETE` on the same address takes it back. The visit keeps its time: whether a late arrival is still
 * seen, or for how long, is the clinic's call.
 */
export interface ReportMyClinicLatenessRequest {
    /** One of `CLINIC_LATE_MINUTES_CHOICES`. */
    minutes: number;
}
