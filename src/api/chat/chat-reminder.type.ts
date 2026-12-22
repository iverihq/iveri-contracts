import type { IsoDateTime } from '../../type/iso-date-time.type.js';

import type { ChatStarredMessage } from './chat-message.type.js';

/** `PUT /messages/:id/reminder`, replacing the reminder I had on it. */
export interface SetChatReminderRequest {
    /** Ahead of now, at most `CHAT_REMINDER_MAX_DAYS`. An instant: a client chooses and shows it by its own clock. */
    remindAt: IsoDateTime;
}

/** A message I asked to be reminded about. Nobody else sees it. */
export interface ChatReminder extends Omit<ChatStarredMessage, 'starredAt'> {
    remindAt: IsoDateTime;
    /** Its time has come, and it waits for me to say it is done. */
    isDue: boolean;
}

/** `GET /me/reminders`: those whose time has come, the longest waiting first, then the soonest. */
export interface ChatReminderList {
    reminders: ChatReminder[];
}
