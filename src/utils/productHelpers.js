export function getProductId(product) {
  if (!product || typeof product !== "object") return "";

  const id = product._id ?? product.id ?? product.productId;

  return id == null ? "" : String(id);
}

export function getProductLabel(value) {
  if (value == null || value === "") return "Uncategorized";

  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (typeof value === "object") {
    return (
      value.name ?? value.title ?? value.label ?? value._id ?? "Uncategorized"
    );
  }

  return "Uncategorized";
}

/**
 * Extracts all available product image URLs.
 * Supports strings and image objects.
 */
export function getProductImages(product) {
  if (!product || typeof product !== "object") return [];

  const rawImages = product.images ?? product.image ?? [];

  const imageList = Array.isArray(rawImages) ? rawImages : [rawImages];

  return imageList
    .map((image) => {
      if (typeof image === "string") {
        return image.trim();
      }

      if (image && typeof image === "object") {
        return image.url ?? image.secure_url ?? image.src ?? image.path ?? "";
      }

      return "";
    })
    .filter((url) => typeof url === "string" && url.trim() !== "");
}

/**
 * Backward-compatible helper for components
 * that only need the first product image.
 */
export function getProductImage(product) {
  return getProductImages(product)[0] ?? "";
}

export function extractProducts(response) {
  const candidates = [
    response?.products,
    response?.data?.products,
    response?.data?.data?.products,
    response?.data,
    response?.results,
    response?.items,
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate)) return candidate;
  }

  return [];
}

export function extractPagination(
  response,
  currentPage = 1,
  pageSize = 12,
  resultLength = 0,
) {
  const source =
    response?.pagination ??
    response?.meta?.pagination ??
    response?.data?.pagination ??
    response?.data?.meta?.pagination ??
    response?.meta ??
    response?.data ??
    response ??
    {};

  const page = Math.max(
    1,
    Number(source.page ?? source.currentPage ?? currentPage) || currentPage,
  );

  const limit = Math.max(
    1,
    Number(source.limit ?? source.pageSize ?? pageSize) || pageSize,
  );

  const totalItems = Math.max(
    0,
    Number(
      source.totalItems ??
        source.totalProducts ??
        source.total ??
        source.count ??
        response?.totalProducts ??
        response?.total ??
        resultLength,
    ) || 0,
  );

  const calculatedPages = Math.max(1, Math.ceil(totalItems / limit));

  const totalPages = Math.max(
    1,
    Number(source.totalPages ?? source.pages ?? calculatedPages) ||
      calculatedPages,
  );

  return {
    page: Math.min(page, totalPages),
    limit,
    totalItems,
    totalPages,
  };
}

export function formatProductPrice(value) {
  const price = Number(value);

  if (!Number.isFinite(price)) return "—";

  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

export function getProductStock(product) {
  const stock = Number(product?.stock);

  return Number.isFinite(stock) ? stock : 0;
}
