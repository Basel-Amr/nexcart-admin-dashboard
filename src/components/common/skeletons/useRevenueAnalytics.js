
import { useEffect, useMemo, useState } from "react";

import { getAdminOrders } from "../api/orders";

import {
  calculateDailyRevenue,
  calculateRevenueSummary,
  getDateRange,
  getPreviousDateRange,
} from "../utils/revenue";

function extractOrdersResponse(response) {
  let data = response;

  for (let index = 0; index < 3; index += 1) {
    if (Array.isArray(data?.orders)) break;

    if (data?.data) {
      data = data.data;
      continue;
    }

    break;
  }

  if (!Array.isArray(data?.orders)) {
    throw new Error(
      "Unexpected orders API response. Expected an orders array.",
    );
  }

  return {
    orders: data.orders,
    totalPages:
      Number(
        data.totalPages ??
        data.pagination?.totalPages,
      ) || null,
  };
}

async function fetchOrdersByDateRange(from, to) {
  const limit = 100;
  const allOrders = [];
  const maxPages = 100;

  let page = 1;
  let totalPages = null;

  while (page <= maxPages) {
    const response = await getAdminOrders({
      page,
      limit,
      from,
      to,
      sortBy: "createdAt",
      sortDir: "asc",
    });

    const result = extractOrdersResponse(response);

    allOrders.push(...result.orders);

    totalPages = result.totalPages;

    if (totalPages !== null && page >= totalPages) {
      break;
    }

    if (result.orders.length === 0) {
      break;
    }

    if (totalPages === null && result.orders.length < limit) {
      break;
    }

    page += 1;
  }

  if (page > maxPages) {
    throw new Error(
      "The selected range contains too many pages of orders.",
    );
  }

  return allOrders;
}

export default function useRevenueAnalytics({
  period,
  customFrom,
  customTo,
}) {
  const [dailyData, setDailyData] = useState([]);
  const [summary, setSummary] = useState({
    total: 0,
    orders: 0,
  });

  const [previousSummary, setPreviousSummary] = useState({
    total: 0,
    orders: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const dateRange = useMemo(() => {
    if (period === "custom") {
      return {
        from: customFrom,
        to: customTo,
      };
    }

    return getDateRange(Number(period));
  }, [period, customFrom, customTo]);

  useEffect(() => {
    if (!dateRange.from || !dateRange.to) return;

    if (dateRange.from > dateRange.to) {
      setError("Start date cannot be after end date.");
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function loadAnalytics() {
      try {
        setLoading(true);
        setError("");

        const previousRange = getPreviousDateRange(
          dateRange.from,
          dateRange.to,
        );

        // Fetch both periods.
        const [currentOrders, previousOrders] = await Promise.all([
          fetchOrdersByDateRange(
            dateRange.from,
            dateRange.to,
          ),
          fetchOrdersByDateRange(
            previousRange.from,
            previousRange.to,
          ),
        ]);

        if (cancelled) return;

        const currentSummary =
          calculateRevenueSummary(currentOrders);

        const oldSummary =
          calculateRevenueSummary(previousOrders);

        const dailyRevenue = calculateDailyRevenue(
          currentOrders,
          dateRange.from,
          dateRange.to,
        );

        setDailyData(dailyRevenue);
        setSummary(currentSummary);
        setPreviousSummary(oldSummary);

        console.log("Revenue analytics:", {
          dateRange,
          previousRange,
          currentOrders: currentOrders.length,
          previousOrders: previousOrders.length,
          currentSummary,
          oldSummary,
          dailyRevenue,
        });
      } catch (err) {
        if (cancelled) return;

        console.error("Revenue analytics error:", err);

        setError(
          err.response?.data?.message ||
            err.message ||
            "Unable to load revenue analytics.",
        );

        setDailyData([]);
        setSummary({ total: 0, orders: 0 });
        setPreviousSummary({ total: 0, orders: 0 });
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadAnalytics();

    return () => {
      cancelled = true;
    };
  }, [dateRange.from, dateRange.to]);

  return {
    dateRange,
    dailyData,
    summary,
    previousSummary,
    loading,
    error,
  };
}
