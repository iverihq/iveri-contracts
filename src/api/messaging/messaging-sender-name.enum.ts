export enum MessagingSenderNameState {
    /** Asked for, and waiting for Iveri's staff. */
    PENDING = 'pending',
    APPROVED = 'approved',
    /** Refused with a reason. The company may ask again. */
    REFUSED = 'refused',
    /** Approved once and taken back by staff. */
    REVOKED = 'revoked',
}

/** How an operator bills the name: a general word or a foreign brand counts as international. */
export enum MessagingSenderNameTraffic {
    LOCAL = 'local',
    INTERNATIONAL = 'international',
}

/** Whether one operator has registered an approved name. It may be live with one operator and waiting with another. */
export enum MessagingSenderNameRouteState {
    NOT_ASKED = 'not-asked',
    WAITING = 'waiting',
    LIVE = 'live',
    REFUSED = 'refused',
}

/** What is wrong with a name somebody typed, found before staff ever see it. */
export enum MessagingSenderNameProblem {
    /** Shorter than 2 or longer than 11 characters. */
    LENGTH = 'length',
    /** Something other than Latin letters, digits, a space, a dot or a dash. */
    CHARACTERS = 'characters',
    /** No letter at all. */
    NO_LETTER = 'no-letter',
    /** A general word: `SMS`, `Info`, `Verify`. */
    GENERAL_WORD = 'general-word',
    /** An operator's name. */
    OPERATOR_NAME = 'operator-name',
}
