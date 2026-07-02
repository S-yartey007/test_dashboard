import { SearchIcon, ChatIcon, ChevronDownIcon } from "./icons";

export default function Topbar() {
  return (
    <header className="h-[70px] bg-white border-b border-[var(--color-border)] flex items-center justify-between gap-4 px-4 md:px-8">
      <div className="flex-1 max-w-[388px]">
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search"
            className="w-full h-[38px] rounded-full border-[0.6px] border-[var(--color-border)] bg-[var(--color-main-bg)] pl-11 pr-4 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-primary)]/50 outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button type="button" className="relative hidden sm:inline-flex" aria-label="Messages">
          <ChatIcon />
        </button>

        <button type="button" className="relative hidden sm:inline-flex" aria-label="Notifications">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M9 18C13.9706 18 18 13.9706 18 9C18 4.02944 13.9706 0 9 0C4.02944 0 0 4.02944 0 9C0 13.9706 4.02944 18 9 18Z" fill="#F93C65" />
          </svg>
          <span className="absolute -top-1.5 -right-2 text-[12px] font-bold text-white">6</span>
        </button>

        <div className="hidden md:flex items-center gap-2">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/c4c672fb4c1dacd27c94ce016432b3f293453884?width=80"
            alt="UK Flag"
            className="w-10 h-[27px] rounded-[5px] object-cover"
          />
          <span className="text-sm font-semibold text-[var(--color-text-muted)]">English</span>
          <ChevronDownIcon />
        </div>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#D8D8D8] shrink-0" />
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-[#404040] leading-tight">Moni Roy</p>
            <p className="text-xs font-semibold text-[#565656] leading-tight">Admin</p>
          </div>
          <ChevronDownIcon />
        </div>
      </div>
    </header>
  );
}
