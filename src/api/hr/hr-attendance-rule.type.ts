import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';

import type { HrAttendanceMarkKind } from './hr-attendance-mark-kind.enum.js';
import { HrAttendanceRuleKind } from './hr-attendance-rule-kind.enum.js';

/** How many minutes each rule may be given, and what it is given until a company says otherwise. */
export const HR_ATTENDANCE_RULE_MINUTES: Readonly<
    Record<HrAttendanceRuleKind, Readonly<{ min: number; max: number; usual: number }>>
> = {
    /** Of grace after the planned start. */
    [HrAttendanceRuleKind.LATE]: { min: 0, max: 120, usual: 10 },
    /** After the planned end, before something counts as missing. */
    [HrAttendanceRuleKind.MISSING]: { min: 30, max: 720, usual: 120 },
    /** Past the planned end that are not worth a mark. */
    [HrAttendanceRuleKind.OVERTIME]: { min: 0, max: 240, usual: 30 },
};

export interface HrAttendanceRule {
    kind: HrAttendanceRuleKind;
    isOn: boolean;
    /** While the rule is off, what it was given last. */
    minutes: number;
    /** Shifts planned to begin from this moment on are looked at, never an earlier one. Null while the rule is off. */
    since: Nullable<IsoDateTime>;
}

/** `GET /attendance/rules`. Every rule, on or off, in the order of `HrAttendanceRuleKind`. */
export interface HrAttendanceRules {
    rules: HrAttendanceRule[];
}

export interface SaveHrAttendanceRule {
    kind: HrAttendanceRuleKind;
    isOn: boolean;
    minutes: number;
}

/**
 * `PUT /attendance/rules`. A rule left out stays as it is. Other minutes count for shifts that begin after the change;
 * switching a rule off hides its marks, and switching it on again starts anew.
 */
export interface SaveHrAttendanceRulesRequest {
    rules: SaveHrAttendanceRule[];
}

/** Something a rule noticed about one planned shift, on the day the shift begins. */
export interface HrAttendanceMark {
    kind: HrAttendanceMarkKind;
    /** The planned start for a late or missing clock-in, the planned end for the other two. */
    plannedAt: IsoDateTime;
    /** How late, or how long past the planned end. Null where something is missing. */
    minutes: Nullable<number>;
}

/** How many of each mark somebody has in a stretch of days. */
export interface HrAttendanceMarkCounts {
    late: number;
    missingClockIn: number;
    missingClockOut: number;
    overtime: number;
    /** Every minute past a planned end that was marked, added up. Not the hours beyond a working week. */
    overtimeMinutes: number;
}
