import NexCartLogo from "../../assets/NexCart-logo.png";

const features = [
  {
    id: 1,
    icon: "fa-solid fa-chart-line",
    title: "Smart Analytics",
    description: "Understand your store performance.",
  },
  {
    id: 2,
    icon: "fa-solid fa-box-open",
    title: "Inventory Management",
    description: "Keep products and stock organized.",
  },
  {
    id: 3,
    icon: "fa-solid fa-users",
    title: "Customer Insights",
    description: "Get closer to your customers.",
  },
  {
    id: 4,
    icon: "fa-solid fa-shield-halved",
    title: "Secure Administration",
    description: "Manage your store with confidence.",
  },
];

function LoginBrandPanel() {
  return (
    <section className="nc-login-left-panel relative hidden min-w-0 flex-col justify-between overflow-hidden p-8 text-white lg:flex xl:p-12">
      {/* Decorative background elements */}
      <div className="nc-brand-orb nc-brand-orb-one" />
      <div className="nc-brand-orb nc-brand-orb-two" />
      <div className="nc-brand-decoration" />

      <div className="relative z-10">
        {/* Brand */}
        <div className="flex items-center gap-4">
          <div className="nc-brand-logo-frame">
            <img
              src={NexCartLogo}
              alt="NexCart logo"
              className="h-[68px] w-[68px] object-contain"
            />
          </div>

          <div>
            <h1 className="text-5xl font-black tracking-[-0.055em] xl:text-6xl">
              Nex<span className="text-(--nc-primary)">Cart</span>
            </h1>

            <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.3em] text-slate-400">
              Commerce Control Center
            </p>
          </div>
        </div>

        {/* Brand message */}
        <div className="mt-14 max-w-lg xl:mt-20">
          <span className="nc-eyebrow">
            <span className="nc-eyebrow-line" />
            COMMERCE, REIMAGINED
          </span>

          <h2 className="mt-5 text-4xl font-extrabold leading-[1.15] tracking-tight text-white xl:text-[48px]">
            Your Store.
            <br />
            <span className="nc-gold-heading">Your Control.</span>
          </h2>

          <div className="nc-brand-divider mt-6" />

          <p className="mt-6 max-w-md text-sm leading-7 text-slate-400 xl:text-base">
            One powerful workspace to manage your e-commerce business. Track
            performance, organize inventory, and make smarter decisions with
            confidence.
          </p>
        </div>

        {/* Features */}
        <div className="mt-10 grid max-w-xl grid-cols-1 gap-3 xl:mt-12 xl:grid-cols-2">
          {features.map((feature) => (
            <div key={feature.id} className="nc-login-feature group">
              <div className="nc-login-feature-icon">
                <i className={feature.icon} />
              </div>

              <div className="min-w-0">
                <h3 className="text-xs font-bold text-white xl:text-sm">
                  {feature.title}
                </h3>

                <p className="mt-1 text-[10px] leading-relaxed text-slate-400 xl:text-xs">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Brand footer */}
      <div className="relative z-10 mt-10 flex items-center justify-between gap-4 border-t border-(--nc-dark-border) pt-5">
        <div className="flex items-center gap-3">
          <span className="nc-live-indicator" />

          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
            Smarter commerce. Simpler management.
          </span>
        </div>

        <span className="text-[9px] font-semibold tracking-wider text-slate-400">
          EST. NEXCART
        </span>
      </div>
    </section>
  );
}

export default LoginBrandPanel;
