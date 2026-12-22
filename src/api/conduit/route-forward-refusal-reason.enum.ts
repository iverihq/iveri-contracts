/** `details.reason` of a refused forward of stored webhooks, for a client to word in its own language. */
export enum RouteForwardRefusalReason {
    /** The route is switched off, so the gateway would send nothing through it. Switch it on first. */
    ROUTE_INACTIVE = 'route-inactive',

    /** Every destination of the route is switched off or deleted. */
    NO_ACTIVE_DESTINATION = 'no-active-destination',

    /** Nothing in the range is left to send. */
    NOTHING_TO_SEND = 'nothing-to-send',

    /** This Conduit only inspects webhooks (`MODE=inspect`) and delivers none. */
    INSPECT_ONLY = 'inspect-only',
}
