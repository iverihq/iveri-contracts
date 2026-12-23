import type { UUID } from '../../type/uuid.type.js';

/** Whether a voice note was listened to. */
export interface ChatVoiceState {
    /** I started it at least once. Always true of my own. */
    isHeard: boolean;
    /**
     * Who listened to my note, in the order they did: only people in the conversation now and, between two, only
     * somebody who shows read receipts. Absent for everybody but its author.
     */
    heardBy?: UUID[];
}
