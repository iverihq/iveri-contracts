import type { Nullable } from '../../../type/nil.type.js';
import type { UsageSummary } from '../../billing/usage.type.js';

/** One app on chat-backoffice-web's plans list: billing's month against its plan, and chat-api's name for it. */
export interface ChatBackofficeAppRow {
    /** Null when chat-api did not name it (a deleted app, or the names could not be read); the page shows the id. */
    name: Nullable<string>;
    usage: UsageSummary;
}
