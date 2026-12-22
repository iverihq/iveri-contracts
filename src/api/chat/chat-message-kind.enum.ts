/** What a message carries. `system` is a notice written by a product or by Baasi itself, never by a person. */
export enum ChatMessageKind {
    TEXT = 'text',
    PHOTO = 'photo',
    FILE = 'file',
    VOICE = 'voice',
    /** A question with answers the people in a group choose between; the question is the message's body. */
    POLL = 'poll',
    /** Something a group plans to do, at a time; its title is the message's body. */
    EVENT = 'event',
    /** Things people tick off together; the list's title is the message's body. */
    CHECKLIST = 'checklist',
    SYSTEM = 'system',
}
