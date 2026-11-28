const STATUS_STYLES = {
  pending: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  confirmed: "bg-sky-500/10 text-sky-500 border-sky-500/20",
  processing: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
  shipped: "bg-indigo-500/10 text-indigo-500 border-indigo-500/20",
  delivered: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  cancelled: "bg-rose-500/10 text-rose-500 border-rose-500/20",
  returned: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  paid: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  failed: "bg-rose-500/10 text-rose-500 border-rose-500/20",
  refunded: "bg-purple-500/10 text-purple-500 border-purple-500/20",
};

function OrderStatusBadge({ status = "pending", type = "order" }) {
  const normalizedStatus = String(status).toLowerCase();
  const className =
    STATUS_STYLES[normalizedStatus] ??
    "bg-slate-500/10 text-slate-500 border-slate-500/20";

  const label = normalizedStatus.replaceAll("_", " ");

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold capitalize ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {label || (type === "payment" ? "Unknown" : "Pending")}
    </span>
  );
}

export default OrderStatusBadge;
