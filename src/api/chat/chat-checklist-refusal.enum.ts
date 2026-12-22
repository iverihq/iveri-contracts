/** Why a shared list cannot change, sent as `details.reason`. Apart from `ChatRefusal`: only Baasi's own conversations hold lists. */
export enum ChatChecklistRefusal {
    /** It would hold more than `CHAT_CHECKLIST_MAX_ITEMS` things. */
    FULL = 'checklist-full',
}
