/**
 * Why a courier gave a delivery back before collecting it, as they chose it. For the company only: a sender is told that
 * another courier is being found, never why. There is no free text, so nobody writes down why somebody is unwell.
 */
export enum DeliveryHandBackReason {
    /** Their car, scooter or bicycle cannot go on. */
    VEHICLE_TROUBLE = 'vehicle-trouble',
    /** They cannot get to the pickup. */
    CANNOT_REACH_PICKUP = 'cannot-reach-pickup',
    /** The parcel does not fit what they drive. */
    PARCEL_TOO_LARGE = 'parcel-too-large',
    /** They would come too late. */
    RUNNING_LATE = 'running-late',
    /** Something of their own that they need not explain. */
    PERSONAL = 'personal',
}
