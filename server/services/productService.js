export async function getAllProducts() {
  const { products } = await $fetch("https://dummyjson.com/products?limit=100");

  return products.map((product) => ({
    id: product.id,
    title: product.title,
    price: product.price,
    category: product.category,
    thumbnail: product.thumbnail,
    stock: product.stock,
    rating: product.rating,
  }));
}

export async function getProductById(id) {
  if (!id) return null;
  const product = await $fetch(`https://dummyjson.com/products/${id}`);
  return product;
}
