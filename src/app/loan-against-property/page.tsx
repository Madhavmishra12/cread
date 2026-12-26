import type { Metadata } from "next";
import { products } from "@/lib/site";
import { ProductPage } from "@/components/ProductPage";

const product = products.find((p) => p.slug === "loan-against-property")!;

export const metadata: Metadata = {
  title: product.title,
  description: product.intro,
  alternates: { canonical: "/loan-against-property" },
};

export default function Page() {
  return <ProductPage product={product} />;
}
