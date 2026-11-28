import { Link } from "react-router-dom";
import nexCartLogo from "../../../assets/NexCart-logo.png";

function SidebarHeader({ closeSidebar }) {
  return (
    <header className="relative shrink-0 px-5 pb-5 pt-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/dashboard"
          onClick={closeSidebar}
          className="group flex min-w-0 items-center gap-3"
        >
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-(--nc-primary)/25 bg-(--nc-gold-soft) shadow-[0_4px_18px_var(--nc-gold-glow)] transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
            <img
              src={nexCartLogo}
              alt="NexCart"
              className="h-9 w-auto object-contain"
            />
          </div>

          <div className="min-w-0">
            <h1 className="text-[22px] font-black leading-none tracking-[-0.06em] text-(--nc-text-primary)">
              NEX<span className="text-(--nc-primary)">CART</span>
            </h1>

            <div className="mt-2 flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-(--nc-primary)" />
              <span className="truncate text-[9px] font-bold uppercase tracking-[0.17em] text-(--nc-text-secondary)">
                Commerce Control Center
              </span>
            </div>
          </div>
        </Link>

        <button
          type="button"
          onClick={closeSidebar}
          aria-label="Close navigation menu"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-transparent text-(--nc-text-secondary) transition-all hover:border-(--nc-border-color) hover:bg-(--nc-hover-bg) hover:text-(--nc-primary) lg:hidden"
        >
          <i className="fa-solid fa-xmark text-lg" />
        </button>
      </div>

      <div className="mt-6 flex items-center gap-2">
        <span className="h-px w-8 bg-(--nc-primary)" />
        <span className="text-[9px] font-extrabold uppercase tracking-[0.22em] text-(--nc-text-secondary)">
          Admin workspace
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-(--nc-border-color) to-transparent" />
      </div>
    </header>
  );
}

export default SidebarHeader;
  
