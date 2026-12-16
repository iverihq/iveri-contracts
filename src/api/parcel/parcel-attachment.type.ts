import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelAttachmentKind } from './parcel-attachment-kind.enum.js';

/** An invoice, screenshot or photo in object storage. `url` is short-lived and signed; it is never stored. */
export interface ParcelAttachment {
    id: UUID;
    kind: ParcelAttachmentKind;
    fileName: string;
    contentType: string;
    sizeBytes: number;
    url: string;
    createdAt: IsoDateTime;
}
