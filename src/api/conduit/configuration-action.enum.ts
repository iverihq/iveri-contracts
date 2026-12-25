/** What was done to it. A replaced secret or address is `updated`, and the field says which. */
export enum ConfigurationAction {
    CREATED = 'created',
    UPDATED = 'updated',
    DELETED = 'deleted',
    PAUSED = 'paused',
    RESUMED = 'resumed',
    /** Only a program: its key works no more, and it stays in the list. */
    STOPPED = 'stopped',
}
