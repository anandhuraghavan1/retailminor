import { ProductDetails } from "@/components/products/ProductInformation";
import { PRODUCTS } from "@/services/productService";

export function generateStaticParams() {
  // A static export needs at least one entry, even with no demo data.
  return PRODUCTS.length > 0 ? PRODUCTS.map(({ id }) => ({ id })) : [{ id: "none" }];
}

export default function ProductPage() {
  return <ProductDetails />;
}
