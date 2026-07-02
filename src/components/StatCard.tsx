import type { ReactNode } from "react";

function TrendIcon({ direction }: { direction: "up" | "down" }) {
  return direction === "up" ? (
    <svg width="22" height="24" viewBox="0 0 22 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 6L18.29 8.29L13.41 13.17L9.41 9.17L2 16.59L3.41 18L9.41 12L13.41 16L19.71 9.71L22 12V6H16Z" fill="#00B69B" />
    </svg>
  ) : (
    <svg width="22" height="24" viewBox="0 0 22 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 18L18.29 15.71L13.41 10.83L9.41 14.83L2 7.41L3.41 6L9.41 12L13.41 8L19.71 14.29L22 12V18H16Z" fill="#F93C65" />
    </svg>
  );
}

type StatCardProps = {
  title: string;
  value: string;
  trendDirection: "up" | "down";
  trendValue: string;
  trendLabel: string;
  icon: ReactNode;
};

export default function StatCard({
  title,
  value,
  trendDirection,
  trendValue,
  trendLabel,
  icon,
}: StatCardProps) {
  const trendColor = trendDirection === "up" ? "text-[var(--color-success)]" : "text-[var(--color-danger)]";

  return (
    <div className="rounded-[14px] bg-white shadow-[6px_6px_54px_0_rgba(0,0,0,0.05)] p-4 flex flex-col justify-between min-h-[161px]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-base font-semibold text-[var(--color-text-primary)]/70">{title}</p>
          <p className="mt-4 text-[28px] font-bold tracking-[1px] text-[var(--color-text-primary)]">
            {value}
          </p>
        </div>
        <div className="shrink-0">{icon}</div>
      </div>

      <div className="flex items-center gap-2 mt-4">
        <TrendIcon direction={trendDirection} />
        <span className={`text-base font-semibold ${trendColor}`}>{trendValue}</span>
        <span className="text-base font-semibold text-[#606060]">{trendLabel}</span>
      </div>
    </div>
  );
}
