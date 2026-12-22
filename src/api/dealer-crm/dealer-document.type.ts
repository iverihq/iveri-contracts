import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { DealerDocumentKind } from './dealer-document-kind.enum.js';

/**
 * A paper of a deal, in `GET /deals/:dealId/documents`. Everybody who may read deals may open it, so a supplier's bill,
 * which shows what a car cost, does not belong here.
 */
export interface DealerDocument {
    id: UUID;
    kind: DealerDocumentKind;
    /** What it is called. The uploaded file's name when nobody said. */
    name: string;
    contentType: string;
    bytes: number;
    /** Whether the client sees it on their page after signing in. Off until somebody turns it on. */
    isForClient: boolean;
    uploadedByUserId: UUID;
    uploadedAt: IsoDateTime;
}

/** The fields sent beside `file` in the multipart `POST /deals/:dealId/documents`. */
export interface AddDealerDocumentFields {
    kind: DealerDocumentKind;
    name?: Nullable<string>;
    isForClient?: boolean;
}

export type UpdateDealerDocumentRequest = Partial<AddDealerDocumentFields>;

/** `GET …/documents/:documentId/link`: an address that opens the file for a few minutes. */
export interface DealerDocumentLink {
    url: string;
    expiresAt: IsoDateTime;
}
