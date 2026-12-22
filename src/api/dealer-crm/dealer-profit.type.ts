import type { DealerTotal } from './dealer-money.type.js';

/** `GET /cars/:carId/profit`: everything charged minus everything spent, for a client's car and the lot's alike. */
export interface DealerCarProfit {
    charged: DealerTotal;
    spent: DealerTotal;
    profit: DealerTotal;
    /** False until the car is handed over; the figure can still move either way. */
    isFinal: boolean;
}

/**
 * One month's cars. A line recorded after its car was handed over counts in the month it was recorded, so a month that
 * has ended does not move.
 */
export interface DealerProfitMonth {
    /** `YYYY-MM`. */
    month: string;
    handedOverCount: number;
    charged: DealerTotal;
    spent: DealerTotal;
    profit: DealerTotal;
    /** The part of `profit` from lines that arrived late, for cars handed over in earlier months. */
    late: DealerTotal;
}
