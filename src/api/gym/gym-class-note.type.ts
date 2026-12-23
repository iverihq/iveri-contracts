import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

/** What the gym tells everybody booked on one class, or waiting for a place on it. The public timetable never carries it. */
export interface GymClassNote {
    text: LocalizedText;
    writtenAt: IsoDateTime;
    /** How many more times it may be emailed; never above `GYM_CLASS_NOTE_MAX_EMAILS`. */
    emailsLeft: number;
}

/** `PUT /sessions/:id/note`. Replaces the note there is. At least one language, up to `GYM_CLASS_NOTE_MAX_LENGTH` each. */
export interface WriteGymClassNoteRequest {
    text: LocalizedText;
    /** Also email it to everybody booked or waiting who has a confirmed address. Left out: no email. */
    isEmailed?: boolean;
}
