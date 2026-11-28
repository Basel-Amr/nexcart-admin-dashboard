
export function formatDateInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function getDateRange(days) {
  const today = new Date();

  const end = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const start = addDays(end, -(days - 1));

  return {
    from: formatDateInput(start),
    to: formatDateInput(end),
  };
}

export function getPreviousDateRange(from, to) {
  const start = new Date(`${from}T00:00:00`);
  const end = new Date(`${to}T00:00:00`);

  const days =
    Math.round((end - start) / 86400000) + 1;

  const previousEnd = addDays(start, -1);
  const previousStart = addDays(previousEnd, -(days - 1));

  return {
    from: formatDateInput(previousStart),
    to: formatDateInput(previousEnd),
  };
}

export function getOrderRevenue(order) {
  const status = String(order?.status ?? "").toLowerCase();

  if (["cancelled", "returned"].includes(status)) {
    return null;
  }

  const subtotal = Number(order?.subtotal);
  const discount = Number(order?.discount ?? 0);

  if (
    !Number.isFinite(subtotal) ||
    !Number.isFinite(discount)
  ) {
    return null;
  }

  return Math.max(0, subtotal - discount);
}

export function getOrderDate(order) {
  if (!order?.createdAt) return null;

  const date = String(order.createdAt).slice(0, 10);

  return /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? date
    : null;
}

export function formatChartDate(date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export function calculateDailyRevenue(orders, from, to) {
  const dailyRevenue = new Map();

  const start = new Date(`${from}T00:00:00`);
  const end = new Date(`${to}T00:00:00`);

  // Create a record for every date, including days with zero revenue.
  for (
    let date = new Date(start);
    date <= end;
    date = addDays(date, 1)
  ) {
    const key = formatDateInput(date);

    dailyRevenue.set(key, {
      date: key,
      label: formatChartDate(key),
      revenue: 0,
      orders: 0,
    });
  }

  orders.forEach((order) => {
    const date = getOrderDate(order);
    const amount = getOrderRevenue(order);

    if (!date || amount === null || !dailyRevenue.has(date)) {
      return;
    }

    const record = dailyRevenue.get(date);

    record.revenue += amount;
    record.orders += 1;
  });

  return Array.from(dailyRevenue.values());
}

export function calculateRevenueSummary(orders) {
  return orders.reduce(
    (summary, order) => {
      const amount = getOrderRevenue(order);

      if (amount === null) return summary;

      summary.total += amount;
      summary.orders += 1;

      return summary;
    },
    { total: 0, orders: 0 },
  );
}

export function calculateGrowth(current, previous) {
  if (previous === 0) {
    return current > 0 ? null : 0;
  }

  return ((current - previous) / previous) * 100;
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatCompactCurrency(value) {
  return new Intl.NumberFormat("en-EG", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}
