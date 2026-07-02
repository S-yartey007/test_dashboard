import {
  DashboardIcon,
  ProductsIcon,
  FavoritesIcon,
  InboxIcon,
  OrderListsIcon,
  ProductStockIcon,
  PricingIcon,
  CalendarIcon,
  ToDoIcon,
  ContactIcon,
  InvoiceIcon,
  UIElementsIcon,
  TeamIcon,
  TableIcon,
  SettingsIcon,
  LogoutIcon,
} from "./icons";
import type { ComponentType } from "react";

type NavItem = {
  label: string;
  icon: ComponentType<{ className?: string }>;
  active?: boolean;
};

const mainNavItems: NavItem[] = [
  { label: "Dashboard", icon: DashboardIcon, active: true },
  { label: "Products", icon: ProductsIcon },
  { label: "Favorites", icon: FavoritesIcon },
  { label: "Inbox", icon: InboxIcon },
  { label: "Order Lists", icon: OrderListsIcon },
  { label: "Product Stock", icon: ProductStockIcon },
];

const pagesNavItems: NavItem[] = [
  { label: "Pricing", icon: PricingIcon },
  { label: "Calender", icon: CalendarIcon },
  { label: "To-Do", icon: ToDoIcon },
  { label: "Contact", icon: ContactIcon },
  { label: "Invoice", icon: InvoiceIcon },
  { label: "UI Elements", icon: UIElementsIcon },
  { label: "Team", icon: TeamIcon },
  { label: "Table", icon: TableIcon },
];

function NavLink({ label, icon: Icon, active }: NavItem) {
  return (
    <a
      href="#"
      className={`flex items-center gap-4 rounded-[10px] px-6 py-3.5 mx-4 text-sm font-semibold tracking-[0.3px] transition-colors ${
        active
          ? "bg-[var(--color-blue)] text-white"
          : "text-[var(--color-text-primary)] hover:bg-[var(--color-main-bg)]"
      }`}
    >
      <Icon className="shrink-0" />
      <span>{label}</span>
    </a>
  );
}

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:w-60 lg:flex-col lg:shrink-0 bg-[var(--color-sidebar-bg)] border-r border-[var(--color-border)]">
      <div className="h-[70px] flex items-center px-8">
        <span className="text-2xl font-extrabold">
          <span className="text-[var(--color-blue)]">Dash</span>
          <span className="text-[var(--color-text-primary)]">Stack</span>
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto py-2">
        <ul className="space-y-1">
          {mainNavItems.map((item) => (
            <li key={item.label}>
              <NavLink {...item} />
            </li>
          ))}
        </ul>

        <div className="mt-4 px-8 pb-2 pt-4 border-t border-[var(--color-border)]">
          <span className="text-xs font-semibold tracking-wide text-[var(--color-text-primary)]/60">
            PAGES
          </span>
        </div>

        <ul className="space-y-1">
          {pagesNavItems.map((item) => (
            <li key={item.label}>
              <NavLink {...item} />
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-[var(--color-border)] py-2 mb-4">
        <ul className="space-y-1">
          <li>
            <NavLink label="Settings" icon={SettingsIcon} />
          </li>
          <li>
            <NavLink label="Logout" icon={LogoutIcon} />
          </li>
        </ul>
      </div>
    </aside>
  );
}
