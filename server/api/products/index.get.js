import { getAllProducts } from "~/server/services/productService";

export default defineCachedEventHandler(
  async (event) => {
    const products = await getAllProducts();
    return { products };
  },
  {
    maxAge: 600,
    name: "product-list-cache",
  }
);
