/** Why a dish chosen ahead could not be ordered as it was chosen, as things stand now. */
export enum RestaurantReservationDishProblem {
    /** The branch does not sell it any more. */
    OFF_MENU = 'off-menu',
    /** The kitchen has run out of it. */
    SOLD_OUT = 'sold-out',
    /** It is outside its hours or its section's at the booking's time. Staff can still send it. */
    NOT_SERVED = 'not-served',
    /** Fewer portions are left than were chosen. */
    NOT_ENOUGH_LEFT = 'not-enough-left',
    /** One of the choices on it is gone, or it now asks for one it did not. */
    CHOICES_CHANGED = 'choices-changed',
}
