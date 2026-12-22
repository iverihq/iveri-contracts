/** What is known about a car's damage. A car is published only once somebody has answered this. */
export enum DealerDamageState {
    NONE_KNOWN = 'none-known',
    /** It was damaged and has been repaired. */
    REPAIRED = 'repaired',
    /** It is sold with damage. */
    DAMAGED = 'damaged',
}
