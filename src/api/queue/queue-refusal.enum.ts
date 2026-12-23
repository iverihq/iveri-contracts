/** Why `queue-api` refused something a person can act on, sent as `details.reason` for the client to word. */
export enum QueueRefusal {
    /** Outside the place's hours. `details.opensAt` when it opens again within a week. */
    PLACE_CLOSED = 'place-closed',
    /** Staff stopped taking new people for now. */
    PLACE_PAUSED = 'place-paused',
    /** The service is switched off, or no longer exists. */
    SERVICE_CLOSED = 'service-closed',
    /** As many people wait as the place takes. */
    QUEUE_FULL = 'queue-full',
    /** The wait no longer fits before today's closing. `details.opensAt` when it opens again within a week. */
    FULL_TODAY = 'full-today',
    /** The place asks for the code on its television and none was sent: it was turned on while the page was open. */
    SCREEN_CODE_NEEDED = 'screen-code-needed',
    /** Not a code the television shows, or one it showed too long ago. The person looks at the television again. */
    SCREEN_CODE_WRONG = 'screen-code-wrong',
    /** The ticket is past the point where this can be done. */
    TICKET_STATE = 'ticket-state',
    /** Nobody is behind this person, so there is nobody to let pass. */
    NOBODY_BEHIND = 'nobody-behind',
    /** Somebody who did not come is put back once. */
    TICKET_PUT_BACK_ALREADY = 'ticket-put-back-already',
    /** The desk has to be opened first. */
    DESK_CLOSED = 'desk-closed',
    /** The desk serves somebody else than the screen showed: a second press, or a colleague at the same desk. */
    DESK_CHANGED = 'desk-changed',
    /** The desk still has a person at it. */
    DESK_BUSY = 'desk-busy',
    DESK_NAME_TAKEN = 'desk-name-taken',
    /** The desk no longer gives any service, so it cannot be opened. */
    DESK_WITHOUT_SERVICE = 'desk-without-service',
    SERVICE_LETTER_TAKEN = 'service-letter-taken',
    /** People wait for this service now. */
    SERVICE_IN_USE = 'service-in-use',
    /** People wait or are served in this place now. */
    PLACE_IN_USE = 'place-in-use',
    TOO_MANY_PLACES = 'too-many-places',
    TOO_MANY_SERVICES = 'too-many-services',
    TOO_MANY_DESKS = 'too-many-desks',
}
