import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import StatCard from "@/components/StatCard";
import { OrderIcon, SalesIcon, PendingIcon } from "@/components/StatIcons";
import SalesChart from "@/components/SalesChart";
import DealsTable from "@/components/DealsTable";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full bg-white">
      <Sidebar />

      <div className="flex-1 min-w-0 flex flex-col bg-[var(--color-main-bg)]">
        <Topbar />

        <main className="flex-1 px-4 py-8 md:px-8 md:py-10 space-y-6">
          <h1 className="text-[28px] md:text-[32px] font-bold tracking-[-0.114px] text-[var(--color-text-primary)]">
            Dashboard
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/be15cb070c87f4922a986077bbe471c7301b7999?width=524"
              alt="Total Users"
              className="w-full h-auto rounded-[14px] shadow-[6px_6px_54px_0_rgba(0,0,0,0.05)]"
            />

            <StatCard
              title="Total Order"
              value="10293"
              trendDirection="up"
              trendValue="1.3%"
              trendLabel="Up from past week"
              icon={<OrderIcon />}
            />

            <StatCard
              title="Total Sales"
              value="$89,000"
              trendDirection="down"
              trendValue="4.3%"
              trendLabel="Down from yesterday"
              icon={<SalesIcon />}
            />

            <StatCard
              title="Total Pending"
              value="2040"
              trendDirection="up"
              trendValue="1.8%"
              trendLabel="Up from yesterday"
              icon={<PendingIcon />}
            />
          </div>

          <SalesChart />
          <DealsTable />
        </main>
      </div>
    </div>
  );
}
