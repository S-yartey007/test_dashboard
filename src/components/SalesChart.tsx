import { ChevronDownIcon } from "./icons";

const Y_AXIS_LABELS = ["100%", "80%", "60%", "40%", "20%"];
const X_AXIS_LABELS = ["5k", "10k", "15k", "20k", "25k", "30k", "35k", "40k", "45k", "50k", "55k", "60k"];

const AREA_PATH =
  "M0 194.357L6.31685 172.742L28.4628 171.814L43.9428 163.707L60.1264 163.261L71.9199 151.341L82.2926 120.351L88.942 109.262L106.701 132.391L121.144 135.91L131.712 129.196L144.463 99.5978L181.024 159.61L196.076 133.762L213.334 146.736L222.636 126.956L224.45 117.465L238.459 107.774L245.694 94.6031L253.69 113.001L252.367 125.081L259.743 126.867L265.467 121.49L280.404 0L294.309 147.993L306.692 132.08V122.992L317.276 113.601L322.232 106.402L331.352 95.5762L353.034 106.865L363.827 113.001L372.54 109.029L387.737 126.88L409.843 91.7944L416.31 110.928L430.171 124.164L443.607 119.925L449.883 110.925L459.929 106.86L461.195 99.1326L472.658 80.1338L489.488 85.5296L494.62 68.6429L517.698 179.417L534.151 157.266L555.832 155.716L581.813 171.438L591.906 110.11L604.568 113.562L610.527 106.355L613.884 108.657L620.183 107.954L623.782 111.056L633.781 113.078L633.959 119.941L645.911 124.291L660.845 123.328L661.63 111.842L650.376 36.6687L676.602 67.4881L689.725 77.8433L722.56 56.6674L741.089 71.7249H747.018H753.705L761.84 81.1685L771.721 91.7944L824.501 95.5762L832.984 80.1338L868.556 124.158L889.032 85.5296L910.07 99.0865L929.93 82.0381L951.901 95.5762L968.504 104.409L977.825 101.709L988.119 94.6031L998 85.5296V194.357H82.6059H0Z";

const LINE_PATH =
  "M0 195.357L6.38304 172.929L28.5254 172L44.0028 163.882L60.1838 163.435L71.9753 151.499L82.3463 120.466L89.1322 109.362L106.751 132.523L121.191 136.047L131.758 129.323L144.311 99.2186L181.061 159.779L196.111 133.896L213.366 146.888L222.666 127.08L224.481 117.577L238.487 107.871L245.721 94.6829L253.716 113.106L252.393 125.202L259.768 126.991L265.49 121.607L280.404 0L294.328 148.146L306.708 132.211V123.111L317.292 113.706L322.246 106.498L331.365 95.6574L353.043 106.962L363.835 113.106L372.546 109.129L387.741 127.005L409.843 91.8704L416.309 111.03L430.168 124.284L443.602 120.039L449.876 111.027L459.921 106.956L461.187 99.2186L472.648 80.1938L489.475 85.597L494.702 70.5222L517.68 179.613L534.13 157.431L555.808 155.88L581.785 171.623L591.876 110.211L604.536 113.668L610.494 106.451L613.85 108.756L620.148 108.052L623.747 111.158L633.744 113.184L633.922 120.055L645.872 124.411L660.804 123.447L661.589 111.945L650.376 36.6687L676.558 67.5308L689.679 77.9002L722.509 56.6953L740.766 71.7733H753.376L771.64 91.8704L796.418 95.6574H824.141L832.621 80.1938L852.047 104.383L868.178 125.202L889.128 85.597C889.128 85.597 908.302 100.25 910.504 99.2186C912.706 98.1868 931.03 82.0059 931.03 82.0059L948.802 94.6829L970.045 106.498L987.688 95.6574L996 85.597H993.614H994.894";

const DOTS: { cx: number; cy: number; highlight?: boolean }[] = [
  { cx: 280, cy: -5, highlight: true },
  { cx: 246, cy: 94 },
  { cx: 181, cy: 158 },
  { cx: 145, cy: 98 },
  { cx: 89, cy: 107 },
  { cx: 59, cy: 162 },
  { cx: 1, cy: 192 },
  { cx: 331, cy: 95 },
  { cx: 410, cy: 89 },
  { cx: 495, cy: 68 },
  { cx: 517, cy: 178 },
  { cx: 582, cy: 170 },
  { cx: 651, cy: 36 },
  { cx: 660, cy: 121 },
  { cx: 689, cy: 76 },
  { cx: 721, cy: 56 },
  { cx: 833, cy: 79 },
  { cx: 868, cy: 125 },
  { cx: 889, cy: 84 },
  { cx: 931, cy: 82 },
];

export default function SalesChart() {
  return (
    <div className="rounded-[14px] bg-white shadow-[6px_6px_54px_0_rgba(0,0,0,0.05)] p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl md:text-2xl font-bold text-[var(--color-text-primary)]">Sales Details</h2>
        <button
          type="button"
          className="flex items-center gap-2 h-7 px-3 rounded border-[0.6px] border-[#D5D5D5] bg-[#FCFDFD] text-xs font-medium text-[var(--color-text-primary)]/40"
        >
          October
          <ChevronDownIcon />
        </button>
      </div>

      <div className="flex gap-2 md:gap-4">
        <div className="flex flex-col justify-between text-xs font-semibold text-[var(--color-text-primary)]/40 py-1 shrink-0">
          {Y_AXIS_LABELS.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        <div className="relative flex-1 min-w-0 pt-9">
          <div
            aria-hidden
            className="absolute inset-x-0 top-9 bottom-0 flex flex-col justify-between opacity-70 pointer-events-none"
          >
            {Y_AXIS_LABELS.map((label) => (
              <div key={label} className="border-t border-[#EAEAEA] w-full" />
            ))}
          </div>

          <div
            className="absolute bg-[var(--color-blue)] text-white text-xs font-bold rounded-[10px] px-2.5 py-1 -translate-y-full"
            style={{ left: `${(280 / 998) * 100}%`, top: 0 }}
          >
            64,3664.77
          </div>

          <svg viewBox="0 0 998 196" className="w-full h-auto block" preserveAspectRatio="none">
            <defs>
              <linearGradient id="salesAreaGradient" x1="249.5" y1="97.1783" x2="249.5" y2="194.357" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4379EE" stopOpacity="0.16" />
                <stop offset="1" stopColor="white" stopOpacity="0.176942" />
              </linearGradient>
            </defs>
            <path d={AREA_PATH} fill="url(#salesAreaGradient)" />
            <path d={LINE_PATH} stroke="#4379EE" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" />
            {DOTS.map((dot, index) => (
              <circle
                key={index}
                cx={dot.cx}
                cy={dot.cy}
                r={4}
                fill={dot.highlight ? "#4880FF" : "#4379EE"}
              />
            ))}
          </svg>

          <div className="flex justify-between mt-3 text-xs font-semibold text-[var(--color-text-primary)]/40">
            {X_AXIS_LABELS.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
