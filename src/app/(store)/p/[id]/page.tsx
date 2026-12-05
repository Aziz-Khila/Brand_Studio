import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { formatPrice } from "@/brand";
import { loadBrand } from "@/brand/identity";
import { loadProducts } from "@/brand/products";
import { StoreHome } from "@/components/sections/StoreHome";

type Props = { params: Promise<{ id: string }> };

const findProduct = async (id: string) => (await loadProducts()).find((product) => product.id === id);

export async function generateStaticParams() {
  return (await loadProducts()).map((product) => ({ id: product.id }));
}

/** Link preview of one piece: its name, price and front photo. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [product, brand] = await Promise.all([findProduct((await params).id), loadBrand()]);
  if (!product) return {};
  const title = `${product.name} — ${formatPrice(product.price, brand)} — ${brand.name}`;
  const description = product.description || brand.description;
  // A resized copy: chat apps skip preview images that are too heavy.
  const image = `/_next/image?url=${encodeURIComponent(product.colors[0].images.front)}&w=640&q=75`;
  return {
    title,
    description,
    openGraph: { title, description, siteName: brand.name, type: "website", images: [{ url: image }] },
    twitter: { card: "summary", title, description, images: [image] },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await findProduct((await params).id);
  // Removed or renamed pieces land on the store instead of an error page.
  if (!product) redirect("/");
  return <StoreHome productId={product.id} />;
}
