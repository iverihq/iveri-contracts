import type { IsoDateTime } from '../../type/iso-date-time.type.js';
import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

import type { ParcelBusinessExpenseCategory } from './parcel-business-expense-category.enum.js';
import type { ParcelAmount } from './parcel-money.type.js';

/**
 * Money a business spends that is not goods for sale. Once paid it is a ledger entry in the business's books. The
 * receipt is an attachment (`ParcelAttachmentKind.RECEIPT`) uploaded first and named here.
 */
export interface ParcelBusinessExpense extends ParcelAmount {
    id: UUID;
    businessId: UUID;
    /** `YYYY-MM-DD`, the day the cost belongs to. */
    date: string;
    category: ParcelBusinessExpenseCategory;
    description: string;
    isPaid: boolean;
    paidOn: Nullable<string>;
    moneyAccountId: Nullable<UUID>;
    receiptAttachmentId: Nullable<UUID>;
    createdAt: IsoDateTime;
}

export interface SaveParcelBusinessExpenseRequest {
    date: string;
    category: ParcelBusinessExpenseCategory;
    description: string;
    amountMinor: number;
    currency: string;
    isPaid: boolean;
    paidOn?: Nullable<string>;
    moneyAccountId?: Nullable<UUID>;
    receiptAttachmentId?: Nullable<UUID>;
}

export interface ParcelBusinessExpenseListQuery {
    from?: string;
    to?: string;
    categories?: ParcelBusinessExpenseCategory[];
    isPaid?: boolean;
    cursor?: string;
    limit?: number;
}
