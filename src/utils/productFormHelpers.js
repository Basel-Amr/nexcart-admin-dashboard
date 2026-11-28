export const EMPTY_PRODUCT_FORM = {
  name: "",
  shortDescription: "",
  description: "",
  price: "",
  discountPrice: "",
  stock: "",
  sku: "",
  category: "",
  subcategory: "",
  brand: "",
  tags: "",
  featured: false,
  isActive: true,
};

export const MAX_PRODUCT_IMAGES = 5;
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export function unwrapProductResponse(response) {
  return (
    response?.product ?? response?.data?.product ?? response?.data ?? response
  );
}

export function getProductFormValues(product = {}) {
  const category =
    typeof product.category === "object"
      ? (product.category?.name ?? product.category?._id ?? "")
      : (product.category ?? "");

  const subcategory =
    typeof product.subcategory === "object"
      ? (product.subcategory?.name ?? product.subcategory?._id ?? "")
      : (product.subcategory ?? "");

  return {
    name: product.name ?? "",
    shortDescription: product.shortDescription ?? "",
    description: product.description ?? "",
    price: product.price ?? "",
    discountPrice: product.discountPrice ?? "",
    stock: product.stock ?? "",
    sku: product.sku ?? "",
    category,
    subcategory,
    brand: product.brand ?? "",
    tags: Array.isArray(product.tags)
      ? product.tags.join(", ")
      : (product.tags ?? ""),
    featured: Boolean(product.featured),
    isActive: product.isActive ?? true,
  };
}

/**
 * Returns existing product images with their URL and Cloudinary public_id.
 */
export function getProductImages(product) {
  const rawImages = product?.images ?? product?.image ?? [];
  const imageList = Array.isArray(rawImages) ? rawImages : [rawImages];

  return imageList
    .map((image) => {
      if (typeof image === "string") {
        return {
          url: image,
          public_id: null,
        };
      }

      return {
        url: image?.url ?? image?.secure_url ?? image?.path ?? "",
        public_id: image?.public_id ?? null,
      };
    })
    .filter((image) => image.url);
}

/**
 * Kept for components that only need image URLs.
 */
export function getProductImageUrls(product) {
  return getProductImages(product).map((image) => image.url);
}

export function validateProductForm(form, images, existingImages = []) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = "Product name is required.";
  }

  if (!form.shortDescription.trim()) {
    errors.shortDescription = "Short description is required.";
  }

  if (!form.description.trim()) {
    errors.description = "Product description is required.";
  }

  if (!form.category.trim()) {
    errors.category = "Category is required.";
  }

  if (
    form.price === "" ||
    !Number.isFinite(Number(form.price)) ||
    Number(form.price) <= 0
  ) {
    errors.price = "Enter a valid price greater than zero.";
  }

  if (
    form.discountPrice !== "" &&
    (!Number.isFinite(Number(form.discountPrice)) ||
      Number(form.discountPrice) <= 0 ||
      Number(form.discountPrice) >= Number(form.price))
  ) {
    errors.discountPrice =
      "Discount price must be positive and lower than the regular price.";
  }

  if (
    form.stock === "" ||
    !Number.isInteger(Number(form.stock)) ||
    Number(form.stock) < 0
  ) {
    errors.stock = "Enter a valid whole number of 0 or more.";
  }

  if (images.length + existingImages.length === 0) {
    errors.images = "Please upload at least one product image.";
  }

  if (images.length + existingImages.length > MAX_PRODUCT_IMAGES) {
    errors.images = `A maximum of ${MAX_PRODUCT_IMAGES} product images is allowed.`;
  }

  return errors;
}

/**
 * Builds the multipart/form-data body expected by the products API.
 */
export function buildProductFormData(form, images = [], deletedImages = []) {
  const payload = new FormData();

  payload.append("name", form.name.trim());
  payload.append("shortDescription", form.shortDescription.trim());
  payload.append("description", form.description.trim());
  payload.append("price", String(Number(form.price)));
  payload.append("stock", String(Number(form.stock)));
  payload.append("category", form.category.trim());
  payload.append("featured", String(Boolean(form.featured)));
  payload.append("isActive", String(Boolean(form.isActive)));

  if (form.discountPrice !== "") {
    payload.append("discountPrice", String(Number(form.discountPrice)));
  }

  if (form.sku.trim()) {
    payload.append("sku", form.sku.trim());
  }

  if (form.subcategory.trim()) {
    payload.append("subcategory", form.subcategory.trim());
  }

  if (form.brand.trim()) {
    payload.append("brand", form.brand.trim());
  }

  // Send tags as repeated multipart fields.
  // This requires the backend to parse repeated fields as an array.
  const tags = String(form.tags || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  tags.forEach((tag) => {
    payload.append("tags", tag);
  });

  // New images to upload.
  images.forEach((image) => {
    payload.append("images", image);
  });

  // Existing Cloudinary images to delete.
  if (deletedImages.length > 0) {
    payload.append("deletedImages", JSON.stringify(deletedImages));
  }

  return payload;
}
