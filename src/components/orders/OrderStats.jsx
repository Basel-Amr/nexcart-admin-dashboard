const cards = [
  {
    key: "total",
    label: "Total Orders",
    icon: "fa-solid fa-bag-shopping",
    color: "text-(--nc-primary)",
    background: "bg-(--nc-primary)/10",
  },
  {
    key: "pending",
    label: "Pending",
    icon: "fa-regular fa-clock",
    color: "text-amber-500",
    background: "bg-amber-500/10",
  },
  {
    key: "processing",
    label: "Processing",
    icon: "fa-solid fa-box",
    color: "text-sky-500",
    background: "bg-sky-500/10",
  },
  {
    key: "revenue",
    label: "Page Order Value",
    icon: "fa-solid fa-wallet",
    color: "text-emerald-500",
    background: "bg-emerald-500/10",
  },
];

function OrderStats({ total = 0, orders = [] }) {
  const pending = orders.filter((order) => order.status === "pending").length;

  const processing = orders.filter((order) =>
    ["confirmed", "processing", "shipped"].includes(order.status),
  ).length;

  const revenue = orders.reduce(
    (sum, order) => sum + (Number(order.totalPrice) || 0),
    0,
  );

  const values = {
    total: total.toLocaleString("en-US"),
    pending: pending.toLocaleString("en-US"),
    processing: processing.toLocaleString("en-US"),
    revenue: `${revenue.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} EGP`,
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.key}
          className="group rounded-2xl border border-(--nc-border-color) bg-(--nc-surface) p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-(--nc-text-secondary)">
              {card.label}
            </p>

            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.background} ${card.color}`}
            >
              <i className={card.icon} />
            </div>
          </div>

          <p className="mt-5 break-words text-2xl font-extrabold tracking-tight text-(--nc-text-primary)">
            {values[card.key]}
          </p>

          <p className="mt-2 text-xs text-(--nc-text-secondary)">
            {card.key === "total"
              ? "Across all result pages"
              : card.key === "revenue"
                ? "Based on orders on this page"
                : "Based on orders on this page"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default OrderStats;
