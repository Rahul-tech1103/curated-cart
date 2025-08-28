import { getProductById } from "~/server/services/productService";

export default defineCachedEventHandler(
  async (event) => {
    const id = getRouterParam(event, "id");

    const product = await getProductById(id);

    if (!product) {
      throw createError({
        statusCode: 404,
        statusMessage: `Product with ID ${id} not found.`,
      });
    }

    return product;
  },
  {
    maxAge: 600,
    getKey: (event) => `product-${getRouterParam(event, "id")}`,
  }
);
