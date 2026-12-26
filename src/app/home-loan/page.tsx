import type { Metadata } from "next";
import { products } from "@/lib/site";
import { ProductPage } from "@/components/ProductPage";

const product = products.find((p) => p.slug === "home-loan")!;

export const metadata: Metadata = {
  title: product.title,
  description: product.intro,
  alternates: { canonical: "/home-loan" },
};

export default function Page() {
  return <ProductPage product={product} />;
}
