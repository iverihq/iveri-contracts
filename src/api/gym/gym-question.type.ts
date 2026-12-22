import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';
import type { LocalizedText } from '../clinic/localized-text.type.js';

import type { GymQuestionPhase } from './gym-question-phase.enum.js';

export interface GymQuestionOption {
    id: UUID;
    text: LocalizedText;
    /** How many members chose it. */
    answers: number;
}

/** One thing the gym asks its members, with answers to choose from. Nothing ever says who chose what. */
export interface GymQuestion {
    id: UUID;
    text: LocalizedText;
    /** In the order members read them. */
    options: GymQuestionOption[];
    /** A member may choose more than one. */
    allowsSeveral: boolean;
    /** Members see the numbers, from `GYM_QUESTION_RESULTS_MIN_ANSWERS` answers on. */
    showsResults: boolean;
    /** Asked only of members whose home branch it is, or of everybody when null. */
    branchId: Nullable<UUID>;
    /** `YYYY-MM-DD`, the first day it is asked. */
    startsOn: string;
    /** `YYYY-MM-DD`, the last day it is asked, inclusive. */
    endsOn: string;
    phase: GymQuestionPhase;
    /** When somebody closed it before its last day was over. */
    closedAt: Nullable<IsoDateTime>;
    /** What the gym decided. Members read it once the question is closed. */
    outcome: Nullable<LocalizedText>;
    /** How many members answered. With several choices allowed the choices add up to more. */
    answeredBy: number;
    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** Asked for at most `GYM_QUESTION_MAX_DAYS` days, and never ending before today. */
export interface CreateGymQuestionRequest {
    text: LocalizedText;
    /** From `GYM_QUESTION_MIN_OPTIONS` to `GYM_QUESTION_MAX_OPTIONS` of them. */
    options: LocalizedText[];
    /** False when left out. */
    allowsSeveral?: boolean;
    /** False when left out. */
    showsResults?: boolean;
    branchId?: Nullable<UUID>;
    startsOn: string;
    endsOn: string;
}

/**
 * Only what is sent changes. Once somebody has answered, only `endsOn`, `showsResults` and `outcome` can: changing the
 * rest would change what they said.
 */
export interface UpdateGymQuestionRequest {
    text?: LocalizedText;
    /** Replaces every choice. */
    options?: LocalizedText[];
    allowsSeveral?: boolean;
    showsResults?: boolean;
    branchId?: Nullable<UUID>;
    startsOn?: string;
    endsOn?: string;
    outcome?: Nullable<LocalizedText>;
}

export interface GymMyQuestionOption {
    id: UUID;
    text: LocalizedText;
}

export interface GymQuestionResults {
    answeredBy: number;
    /** One entry per choice, in the question's order. */
    options: { optionId: UUID; answers: number }[];
}

/** A question as a member it is asked of reads it. */
export interface GymMyQuestion {
    id: UUID;
    text: LocalizedText;
    options: GymMyQuestionOption[];
    allowsSeveral: boolean;
    /** The branch it is about, or null for every branch. */
    branchId: Nullable<UUID>;
    endsOn: string;
    /** It can still be answered, or the answer changed. */
    isOpen: boolean;
    /** What the member chose. Empty when they have not answered. */
    myOptionIds: UUID[];
    /** The gym lets members see the numbers of this one. */
    showsResults: boolean;
    /**
     * The numbers, once the member has answered or it is closed. Null before that, when the gym keeps them to itself, and
     * while fewer than `GYM_QUESTION_RESULTS_MIN_ANSWERS` have answered.
     */
    results: Nullable<GymQuestionResults>;
    /** What the gym decided. Null until it is closed and the gym has said. */
    outcome: Nullable<LocalizedText>;
}

/** The whole answer: it replaces what the member chose before. */
export interface AnswerGymQuestionRequest {
    /** At least one; exactly one unless the question allows several. */
    optionIds: UUID[];
}
