import type { UUID } from '../../type/uuid.type.js';

import type { HrLanguageLevel } from './hr-language-level.enum.js';
import type { HrLanguage } from './hr-language.enum.js';

/** How many skills one person can list. */
export const HR_SKILLS_MAX = 20;
export const HR_SKILL_MIN_LENGTH = 2;
export const HR_SKILL_MAX_LENGTH = 40;
/** How many languages one person can list. */
export const HR_SPOKEN_LANGUAGES_MAX = 10;

export interface HrSpokenLanguage {
    language: HrLanguage;
    level: HrLanguageLevel;
}

/** What a person says they can help with. Only they write it, and every colleague sees it in the directory. */
export interface HrMySkills {
    /** In the order the person put them. */
    skills: string[];
    languages: HrSpokenLanguage[];
}

/** Replaces both lists whole. */
export interface UpdateHrMySkillsRequest {
    skills: string[];
    languages: HrSpokenLanguage[];
}

/** A skill as HR sees it on somebody's record, where it can only be taken off. */
export interface HrEmployeeSkill {
    id: UUID;
    name: string;
}

export interface HrEmployeeSkills {
    skills: HrEmployeeSkill[];
    languages: HrSpokenLanguage[];
}
