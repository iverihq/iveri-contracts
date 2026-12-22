/** The moments an agent snoozes to most often. */
export enum ConversationSnoozeChoiceKind {
    IN_THREE_HOURS = 'in-three-hours',
    /** 09:00 tomorrow. */
    TOMORROW = 'tomorrow',
    /** 09:00 next Monday. Left out when tomorrow is Monday. */
    NEXT_MONDAY = 'next-monday',
}
