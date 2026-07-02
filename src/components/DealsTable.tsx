import { ChevronDownIcon } from "./icons";

type DealStatus = "Delivered" | "Pending" | "Rejected";

type Deal = {
  id: number;
  image: string;
  productName: string;
  location: string;
  dateTime: string;
  piece: string;
  amount: string;
  status: DealStatus;
};

const STATUS_STYLES: Record<DealStatus, string> = {
  Delivered: "bg-[var(--color-success)]",
  Pending: "bg-[var(--color-warning)]",
  Rejected: "bg-[var(--color-reject)]",
};

const deals: Deal[] = [
  {
    id: 1,
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/95b75fe0784d8e310e8fbb61f5a05b840e56c19a?width=72",
    productName: "Apple Watch",
    location: "6096 Marjolaine Landing",
    dateTime: "12.09.2026 - 12.53 PM",
    piece: "423",
    amount: "$34,295",
    status: "Delivered",
  },
  {
    id: 2,
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/a0aec7389b59c267fe9e6cb147a75e605ac97963?width=72",
    productName: "Apple Watch",
    location: "6096 Marjolaine Landing",
    dateTime: "12.09.2026 - 12.53 PM",
    piece: "423",
    amount: "$34,295",
    status: "Pending",
  },
  {
    id: 3,
    image:
      "https://api.builder.io/api/v1/image/assets/TEMP/a0aec7389b59c267fe9e6cb147a75e605ac97963?width=72",
    productName: "Apple Watch",
    location: "6096 Marjolaine Landing",
    dateTime: "12.09.2026 - 12.53 PM",
    piece: "423",
    amount: "$34,295",
    status: "Rejected",
  },
];

const GRID_COLS = "grid-cols-[2fr_2fr_2fr_0.7fr_1fr_1fr]";

export default function DealsTable() {
  return (
    <div className="rounded-[14px] bg-white shadow-[6px_6px_54px_0_rgba(0,0,0,0.05)] p-4 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-[var(--color-text-primary)]">Deals Details</h2>
        <button
          type="button"
          className="flex items-center gap-2 h-7 px-3 rounded border-[0.6px] border-[#D5D5D5] bg-[#FCFDFD] text-xs font-medium text-[var(--color-text-primary)]/40"
        >
          October
          <ChevronDownIcon />
        </button>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[720px]">
          <div className={`grid ${GRID_COLS} gap-4 rounded-xl bg-[#F1F4F9] px-6 py-4`}>
            <span className="text-sm font-bold text-[var(--color-text-primary)]">Product Name</span>
            <span className="text-sm font-bold text-[var(--color-text-primary)]">Location</span>
            <span className="text-sm font-bold text-[var(--color-text-primary)]">Date - Time</span>
            <span className="text-sm font-bold text-[var(--color-text-primary)]">Piece</span>
            <span className="text-sm font-bold text-[var(--color-text-primary)]">Amount</span>
            <span className="text-sm font-bold text-[var(--color-text-primary)]">Status</span>
          </div>

          {deals.map((deal, index) => (
            <div
              key={deal.id}
              className={`grid ${GRID_COLS} gap-4 items-center px-6 py-4 ${
                index !== deals.length - 1 ? "border-b border-[#979797]/40" : ""
              }`}
            >
              <div className="flex items-center gap-4">
                <img src={deal.image} alt={deal.productName} className="w-9 h-9 rounded-full bg-[#D8D8D8] object-cover" />
                <span className="text-sm font-semibold text-[var(--color-text-primary)]/80">{deal.productName}</span>
              </div>
              <span className="text-sm font-semibold text-[var(--color-text-primary)]/80">{deal.location}</span>
              <span className="text-sm font-semibold text-[var(--color-text-primary)]/80">{deal.dateTime}</span>
              <span className="text-sm font-semibold text-[var(--color-text-primary)]/80">{deal.piece}</span>
              <span className="text-sm font-semibold text-[var(--color-text-primary)]/80">{deal.amount}</span>
              <span>
                <span
                  className={`inline-flex items-center justify-center rounded-full px-4 py-1.5 text-sm font-bold text-white ${STATUS_STYLES[deal.status]}`}
                >
                  {deal.status}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
