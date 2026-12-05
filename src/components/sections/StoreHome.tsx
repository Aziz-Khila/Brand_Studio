import { Preloader } from "@/components/layout/Preloader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Categories } from "@/components/sections/Categories";
import { QuickView } from "@/components/commerce/QuickView";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { ProductUrl } from "@/components/commerce/ProductUrl";

/** The store page; with `productId` (a shared product link) that piece opens once the intro is done. */
export function StoreHome({ productId }: { productId?: string }) {
  return (
    <>
      <Preloader />
      <Header />
      <main>
        <Hero />
        <Manifesto />
        <Categories />
      </main>
      <Footer />
      <QuickView />
      <CartDrawer />
      <ProductUrl initialId={productId} />
    </>
  );
}
