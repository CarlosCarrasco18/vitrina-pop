export const sumPrices = (products) =>
  products.reduce((total, product) => total + product.price, 0);
