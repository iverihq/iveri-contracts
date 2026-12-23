import type { Nullable } from '../../type/nil.type.js';
import type { UUID } from '../../type/uuid.type.js';

/** One line the shop shows above every page. Sent only while it is on. */
export interface ShopNotice {
    /** New whenever the words or the link change, so a client can remember which notice its reader closed. */
    id: UUID;
    /** The shop's own words, in whatever language it wrote them. Plain text on one line. */
    text: string;
    /** The category the notice leads to. Null: it leads nowhere, or that category was deleted. */
    categorySlug: Nullable<string>;
}
