/** The longest message text, in characters. */
export const CHAT_MESSAGE_MAX_LENGTH = 4000;

/** The most people a group can hold, its owner included. */
export const CHAT_GROUP_MAX_MEMBERS = 256;

/** The longest group title. */
export const CHAT_GROUP_TITLE_MAX_LENGTH = 80;

/** The longest group description. */
export const CHAT_GROUP_DESCRIPTION_MAX_LENGTH = 500;

/** How many invitation links one group can have at once, those that have ended included until they are closed. */
export const CHAT_INVITE_LINKS_PER_GROUP = 10;

/** The longest name of an invitation link. */
export const CHAT_INVITE_LINK_NAME_MAX_LENGTH = 40;

/** The longest an invitation link with an end can work, in hours: a year. */
export const CHAT_INVITE_LINK_MAX_HOURS = 8760;

/** The most people one invitation link with a limit can let in: as many as a group can hold. */
export const CHAT_INVITE_LINK_MAX_USES = CHAT_GROUP_MAX_MEMBERS;

/** How many people one message can name with `@`. */
export const CHAT_MENTIONS_PER_MESSAGE = 50;

/** How many messages one conversation can hold pinned at once. */
export const CHAT_PINNED_MESSAGE_LIMIT = 10;

/** How many conversations one message can be forwarded to at once. */
export const CHAT_FORWARD_TARGETS = 5;

/** How many messages of one conversation can be selected, to forward or delete them together. */
export const CHAT_SELECTED_MESSAGES = 30;

/** The longest name somebody can give a contact for themselves. */
export const CHAT_CONTACT_NAME_MAX_LENGTH = 80;

/** The longest poll question. */
export const CHAT_POLL_QUESTION_MAX_LENGTH = 300;

/** The longest poll answer. */
export const CHAT_POLL_OPTION_MAX_LENGTH = 100;

/** The fewest answers a poll offers. */
export const CHAT_POLL_MIN_OPTIONS = 2;

/** The most answers a poll offers. */
export const CHAT_POLL_MAX_OPTIONS = 10;

/** The longest title of an event. */
export const CHAT_EVENT_TITLE_MAX_LENGTH = 100;

/** The longest place of an event. */
export const CHAT_EVENT_PLACE_MAX_LENGTH = 200;

/** The longest note on an event. */
export const CHAT_EVENT_NOTE_MAX_LENGTH = 500;

/** How long before an event its group can be reminded, in minutes. */
export const CHAT_EVENT_REMINDER_MINUTES: readonly number[] = [15, 60, 180, 1440];

/** How far ahead an event can start, in days. */
export const CHAT_EVENT_MAX_DAYS = 365;

/** How many events still to come one group can hold. */
export const CHAT_EVENTS_PER_GROUP = 20;

/** How long after it starts an event stays in the lists of what is coming, in hours. */
export const CHAT_EVENT_LISTED_HOURS = 3;

/** The longest title of a shared list. */
export const CHAT_CHECKLIST_TITLE_MAX_LENGTH = 100;

/** The longest thing on a shared list. */
export const CHAT_CHECKLIST_ITEM_MAX_LENGTH = 200;

/** How many things one shared list can hold, ticked ones included. */
export const CHAT_CHECKLIST_MAX_ITEMS = 50;

/** How many messages one person can be reminded about at once, those whose time has come included. */
export const CHAT_REMINDER_LIMIT = 50;

/** How far ahead somebody can ask to be reminded, in days. */
export const CHAT_REMINDER_MAX_DAYS = 365;

/** The longest status line, its emoji apart. */
export const CHAT_STATUS_LINE_MAX_LENGTH = 80;

/** How far ahead a status line can end, in days. */
export const CHAT_STATUS_LINE_MAX_DAYS = 365;

/** How many messages one person can have waiting to go out in one conversation. */
export const CHAT_SCHEDULED_MESSAGES_PER_CONVERSATION = 20;

/** How far ahead a message can be scheduled, in days. */
export const CHAT_SCHEDULED_MESSAGE_MAX_DAYS = 365;

/** How long after sending a message its author may still change it. */
export const CHAT_EDIT_WINDOW_HOURS = 48;

/** How long after sending a message its author may still delete it for everyone. */
export const CHAT_DELETE_WINDOW_HOURS = 48;

/** How many conversations one person can pin. */
export const CHAT_PIN_LIMIT = 5;

/** How many folders one person can sort their conversations into. */
export const CHAT_FOLDER_LIMIT = 10;

/** The longest folder name. */
export const CHAT_FOLDER_NAME_MAX_LENGTH = 30;

/** How many conversations one folder can hold, archived ones included. */
export const CHAT_FOLDER_CONVERSATION_LIMIT = 200;

/** How many attachments one message can carry. */
export const CHAT_ATTACHMENTS_PER_MESSAGE = 10;

/** How many of the groups two people are both in are listed. */
export const CHAT_COMMON_GROUP_LIMIT = 50;

/** The longest voice note, in seconds. */
export const CHAT_VOICE_MAX_SECONDS = 300;

/** The largest upload, in bytes. */
export const CHAT_ATTACHMENT_MAX_BYTES = 25 * 1024 * 1024;

/** The reactions offered first. Any single emoji is accepted. */
export const CHAT_QUICK_REACTIONS: readonly string[] = ['👍', '❤️', '😂', '😮', '😢', '🙏'];

/**
 * A Baasi handle: Latin letters, digits, dots and underscores, 3 to 30 characters, lower case, never
 * starting or ending with a dot. Latin only is what keeps a Cyrillic `а` from impersonating somebody.
 */
export const CHAT_HANDLE_PATTERN = /^(?!\.)(?!.*\.$)[a-z0-9._]{3,30}$/;

/**
 * The Socket.IO namespace of `chat-realtime`. `chat-api` emits into it through the Redis adapter, to
 * the room `t:<tenantId>:p:<userId>` of each person a frame is for, so no credential is needed to act
 * for the tenant a conversation belongs to.
 */
export const CHAT_REALTIME_NAMESPACE = '/chat';

/** What `chat-realtime` says to a socket. */
export const CHAT_SOCKET_EVENT = {
    READY: 'chat.ready',
    ERROR: 'chat.error',
    FRAME: 'chat.frame',
} as const;
