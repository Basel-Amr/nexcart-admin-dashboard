import { NavLink } from "react-router-dom";

function SidebarNavItem({ item, closeSidebar }) {
  return (
    <NavLink
      to={item.path}
      end={item.end}
      onClick={closeSidebar}
      className={({ isActive }) => `
        group relative flex min-h-[48px] items-center gap-3
        overflow-hidden rounded-xl border px-3
        text-[13px] font-medium
        transition-all duration-300 ease-out

        ${
          isActive
            ? "border-(--nc-primary)/20 bg-(--nc-gold-soft) text-(--nc-primary) shadow-sm"
            : "border-transparent text-(--nc-text-secondary) hover:border-(--nc-border-color) hover:bg-(--nc-hover-bg) hover:text-(--nc-text-primary)"
        }
      `}
    >
      {({ isActive }) => (
        <>
          {/* Active indicator */}
          <span
            className={`
              absolute bottom-2 left-0 top-2 w-[3px]
              rounded-r-full bg-(--nc-primary)
              transition-all duration-300
              ${isActive ? "opacity-100" : "opacity-0"}
            `}
          />

          {/* Subtle active background highlight */}
          {isActive && (
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-(--nc-primary)/[0.07] to-transparent" />
          )}

          {/* Icon container */}
          <span
            className={`
              relative z-10 flex h-[34px] w-[34px] shrink-0
              items-center justify-center rounded-[10px]
              transition-all duration-300
              ${
                isActive
                  ? "bg-(--nc-primary) text-white shadow-[0_3px_10px_var(--nc-gold-glow)]"
                  : "bg-(--nc-hover-bg) text-(--nc-text-secondary) group-hover:scale-105 group-hover:text-(--nc-primary)"
              }
            `}
          >
            <i
              className={`${item.icon} text-[14px] transition-transform duration-300 ${
                isActive ? "" : "group-hover:scale-110"
              }`}
            />
          </span>

          {/* Label */}
          <span className="relative z-10 min-w-0 flex-1 truncate font-semibold tracking-[0.01em]">
            {item.name}
          </span>

          {/* Badge */}
          {item.badge && (
            <span
              className={`
                relative z-10 rounded-md px-2 py-1
                text-[9px] font-extrabold tracking-wider
                transition-colors duration-200
                ${
                  isActive
                    ? "bg-(--nc-primary) text-white"
                    : "border border-(--nc-primary)/20 bg-(--nc-gold-soft) text-(--nc-primary)"
                }
              `}
            >
              {item.badge}
            </span>
          )}

          {/* Active arrow */}
          <i
            className={`
              fa-solid fa-chevron-right relative z-10
              text-[9px] transition-all duration-300
              ${
                isActive
                  ? "translate-x-0 opacity-70"
                  : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-50"
              }
            `}
          />
        </>
      )}
    </NavLink>
  );
}

export default SidebarNavItem;
