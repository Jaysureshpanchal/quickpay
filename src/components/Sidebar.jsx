import {
  LayoutDashboard,
  Link2,
  Receipt,
  Zap,
  Settings,
  X,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Payment Links", icon: Link2 },
  { name: "Transactions", icon: Receipt },
  { name: "Merchant Profile", icon: Settings },
];

export default function Sidebar({
  activePage,
  setActivePage,
  mobileOpen = false,
  setMobileOpen = () => {},
}) {
  function navigate(page) {
    setActivePage(page);
    setMobileOpen(false);
  }

  return (
    <>
      {/* Mobile Background Overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-40
          flex w-64 flex-col
          bg-slate-950 text-white
          p-6 shadow-2xl
          transition-transform duration-300
          md:sticky md:top-0 md:h-screen
          md:shrink-0 md:translate-x-0
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        {/* QuickPay Logo */}
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Lightning Icon */}
            <div
              className="
                relative flex h-12 w-12
                items-center justify-center
                rounded-2xl
                bg-gradient-to-br
                from-emerald-400
                via-emerald-500
                to-teal-600
                shadow-lg shadow-emerald-500/30
              "
            >
              <Zap
                size={26}
                fill="white"
                strokeWidth={2.5}
                className="text-white"
              />
            </div>

            {/* Brand Name */}
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">
                Quick
                <span className="text-emerald-400">
                  Pay
                </span>
              </h1>

              <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">
                Smart Payments
              </p>
            </div>
          </div>

          {/* Close Button for Mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="rounded-lg p-2 text-slate-300 hover:bg-slate-800 md:hidden"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation Heading */}
        <p className="mb-4 px-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Main Menu
        </p>

        {/* Navigation Links */}
        <nav className="space-y-2">
          {menuItems.map(({ name, icon: Icon }) => {
            const isActive = activePage === name;

            return (
              <button
                key={name}
                type="button"
                onClick={() => navigate(name)}
                aria-current={isActive ? "page" : undefined}
                className={`
                  group flex w-full items-center gap-3
                  rounded-xl px-4 py-3
                  text-left font-medium
                  transition-all duration-200
                  ${
                    isActive
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-900/30"
                      : "text-slate-400 hover:translate-x-1 hover:bg-slate-800 hover:text-white"
                  }
                `}
              >
                <Icon
                  size={20}
                  className={
                    isActive
                      ? "text-white"
                      : "text-slate-400 group-hover:text-emerald-400"
                  }
                />

                <span>{name}</span>

                {isActive && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-white" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="mt-auto pt-8">
          <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-slate-800 to-slate-900 p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20">
              <Zap
                size={21}
                className="text-emerald-400"
              />
            </div>

            <h3 className="font-semibold text-white">
              QuickPay
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Simplify payment requests, track transactions,
              and manage your business in one place.
            </p>
          </div>

          <p className="mt-5 text-center text-xs text-slate-600">
            © {new Date().getFullYear()} QuickPay
          </p>
        </div>
      </aside>
    </>
  );
}