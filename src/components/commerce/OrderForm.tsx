"use client";

import { useState, type FormEvent } from "react";
import { getColor } from "@/brand";
import { useBrand, useFormatPrice } from "@/components/providers/BrandProvider";
import { useStore } from "@/components/providers/StoreProvider";
import { TUNISIAN_GOVERNORATES, orderMessage, whatsappLink, type OrderCustomer } from "@/lib/whatsapp";

const field = "w-full border border-ink/20 bg-transparent px-3 py-2.5 text-[16px] focus:border-ink focus:outline-none";

/** Delivery details, then the order opens in WhatsApp, ready to send. */
export function OrderForm({ whatsapp, delivery, onBack }: { whatsapp: string; delivery: number | null; onBack: () => void }) {
  const { lines, subtotal, getProduct } = useStore();
  const brand = useBrand();
  const formatPrice = useFormatPrice();
  const [customer, setCustomer] = useState<OrderCustomer>({ name: "", phone: "", city: "", address: "", note: "" });
  const [link, setLink] = useState<string | null>(null);

  const set = (key: keyof OrderCustomer, value: string) => {
    setCustomer((current) => ({ ...current, [key]: value }));
    setLink(null);
  };
  const total = subtotal + (delivery ?? 0);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const items = lines.flatMap((line) => {
      const product = getProduct(line.productId);
      if (!product) return [];
      return [
        {
          name: product.name,
          color: getColor(product, line.colorId).name,
          size: line.size,
          quantity: line.quantity,
          total: formatPrice(product.price * line.quantity),
        },
      ];
    });
    const url = whatsappLink(
      whatsapp,
      orderMessage({
        brand: brand.name,
        items,
        subtotal: formatPrice(subtotal),
        delivery: delivery === null ? null : delivery === 0 ? "Free" : formatPrice(delivery),
        total: formatPrice(total),
        customer,
      }),
    );
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col border-t border-ink/15">
      <div data-lenis-prevent className="flex-1 space-y-4 overflow-y-auto px-5 py-5 md:px-8">
        <button type="button" onClick={onBack} className="eyebrow link-underline pb-0.5">
          ← Back to cart
        </button>
        <label className="block">
          <span className="eyebrow text-muted">Full name</span>
          <input required autoFocus autoComplete="name" value={customer.name} onChange={(e) => set("name", e.target.value)} className={`${field} mt-1.5`} />
        </label>
        <label className="block">
          <span className="eyebrow text-muted">Phone</span>
          <input
            required
            type="tel"
            autoComplete="tel"
            minLength={8}
            value={customer.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={`${field} mt-1.5`}
          />
        </label>
        <label className="block">
          <span className="eyebrow text-muted">City</span>
          <input
            required
            list={brand.currency === "TND" ? "order-cities" : undefined}
            autoComplete="address-level2"
            value={customer.city}
            onChange={(e) => set("city", e.target.value)}
            className={`${field} mt-1.5`}
          />
          <datalist id="order-cities">
            {TUNISIAN_GOVERNORATES.map((name) => (
              <option key={name} value={name} />
            ))}
          </datalist>
        </label>
        <label className="block">
          <span className="eyebrow text-muted">Address</span>
          <input required autoComplete="street-address" value={customer.address} onChange={(e) => set("address", e.target.value)} className={`${field} mt-1.5`} />
        </label>
        <label className="block">
          <span className="eyebrow text-muted">Note (optional)</span>
          <textarea rows={2} maxLength={300} value={customer.note} onChange={(e) => set("note", e.target.value)} className={`${field} mt-1.5`} />
        </label>
      </div>

      <div className="border-t border-ink/15 px-5 pb-6 pt-5 md:px-8">
        <div className="flex items-center justify-between">
          <span className="eyebrow">Total</span>
          <span className="font-display text-[30px] tabular-nums">{formatPrice(total)}</span>
        </div>
        {delivery === null && <p className="eyebrow mt-1 text-muted">Delivery confirmed by the seller</p>}
        <button type="submit" className="group relative mt-5 flex h-14 w-full items-center justify-center overflow-hidden bg-ink text-on-ink">
          <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-700 ease-expo group-hover:scale-x-100" />
          <span className="eyebrow relative">Send order on WhatsApp</span>
        </button>
        <p className="mt-3 text-center text-sm text-muted">
          {link ? (
            <>
              Press send in WhatsApp to place your order.{" "}
              <a href={link} target="_blank" rel="noreferrer" className="link-underline text-ink">
                Open WhatsApp again
              </a>
            </>
          ) : (
            "Your order is confirmed once the seller replies."
          )}
        </p>
      </div>
    </form>
  );
}
