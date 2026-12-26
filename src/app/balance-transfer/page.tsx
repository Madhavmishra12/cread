import type { Metadata } from "next";
import { products } from "@/lib/site";
import { ProductPage } from "@/components/ProductPage";

const product = products.find((p) => p.slug === "balance-transfer")!;

export const metadata: Metadata = {
  title: product.title,
  description: product.intro,
  alternates: { canonical: "/balance-transfer" },
};

export default function Page() {
  return <ProductPage product={product} />;
}
