import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { Paginated } from '../../type/paginated.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { FinanceCrmAccountingProgram } from './finance-crm-accounting-program.enum.js';
import type { FinanceCrmClientStatus } from './finance-crm-client-status.enum.js';
import type { FinanceCrmLegalForm } from './finance-crm-legal-form.enum.js';
import type { FinanceCrmSizeCategory } from './finance-crm-size-category.enum.js';
import type { FinanceCrmStandInNow } from './finance-crm-stand-in.type.js';

/** What decides which deadlines a client has. */
export interface FinanceCrmClientFacts {
    legalForm: FinanceCrmLegalForm;
    isVatPayer: boolean;
    hasEmployees: boolean;
    hasSmallBusinessStatus: boolean;
    sizeCategory: Nullable<FinanceCrmSizeCategory>;
}

/** Who looks after a client now. Names come from `GET /staff`. */
export interface FinanceCrmClientPeople {
    accountantUserId: Nullable<UUID>;
    assistantUserIds: UUID[];
    reviewerUserId: Nullable<UUID>;
}

/** One company or sole trader the firm keeps the books of. */
export interface FinanceCrmClient extends FinanceCrmClientFacts, FinanceCrmClientPeople {
    id: UUID;
    name: string;
    taxNumber: Nullable<string>;
    accountingProgram: Nullable<FinanceCrmAccountingProgram>;
    status: FinanceCrmClientStatus;

    /** The first day whose deadlines the firm follows for this client. */
    trackedFrom: string;

    /** The client's last day with the firm. Set only when it left. */
    servedUntil: Nullable<string>;

    note: Nullable<string>;

    /** Who stands in now for its accountant, who is away. Null otherwise, and when it has no accountant. */
    standIn: Nullable<FinanceCrmStandInNow>;

    createdAt: IsoDateTime;
    updatedAt: IsoDateTime;
}

/** A client in the list, with what its open work looks like. */
export interface FinanceCrmClientRow extends FinanceCrmClient {
    openJobCount: number;
    lateJobCount: number;

    /** The nearest legal date among its open jobs. */
    nextLegalDate: Nullable<string>;

    /** Deadlines suggested from its facts that nobody has confirmed yet. */
    suggestedDutyCount: number;
}

/** `GET /clients`. Only clients the caller may see. */
export type FinanceCrmClientsPage = Paginated<FinanceCrmClientRow>;

/** `POST /clients`. */
export interface CreateFinanceCrmClientBody extends FinanceCrmClientFacts {
    name: string;
    taxNumber?: Nullable<string>;
    accountingProgram?: Nullable<FinanceCrmAccountingProgram>;
    note?: Nullable<string>;

    /** Defaults to today. An earlier day brings in deadlines already past, at most `trackedBackDays` back. */
    trackedFrom?: string;

    people?: FinanceCrmClientPeople;
}

/** `PATCH /clients/:id`. A field left out is left alone. */
export interface UpdateFinanceCrmClientBody extends Partial<FinanceCrmClientFacts> {
    name?: string;
    taxNumber?: Nullable<string>;
    accountingProgram?: Nullable<FinanceCrmAccountingProgram>;
    note?: Nullable<string>;
    status?: FinanceCrmClientStatus;

    /** Only with `status: left`. Defaults to today. */
    servedUntil?: string;
}

/** `PUT /clients/:id/people`. Replaces who looks after the client. */
export type SetFinanceCrmClientPeopleBody = FinanceCrmClientPeople;

/** `POST /clients/move`: these clients change their accountant at once. */
export interface MoveFinanceCrmClientsBody {
    clientIds: UUID[];
    accountantUserId: UUID;
}

export interface MoveFinanceCrmClientsResponse {
    movedCount: number;
}
