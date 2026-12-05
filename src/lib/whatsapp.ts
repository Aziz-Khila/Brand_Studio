/**
 * Orders are sent as a pre-written WhatsApp message to the seller (no server or payment account):
 * the seller confirms stock, delivery and payment in the chat.
 */

/** International number as wa.me expects it (digits only), or null if it can't be one. */
export function normalizeWhatsapp(input: string, currency: string): string | null {
  if (!/^[+\d\s().-]*$/.test(input)) return null;
  let digits = input.replace(/\D/g, "").replace(/^00/, "");
  // Tunisian numbers are 8 digits; add the country code when it was left out.
  if (currency === "TND" && digits.length === 8) digits = `216${digits}`;
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
}

export type OrderCustomer = {
  name: string;
  phone: string;
  city: string;
  address: string;
  note: string;
};

export type OrderItem = {
  name: string;
  color: string;
  size: string;
  quantity: number;
  /** Already formatted line total. */
  total: string;
};

export function orderMessage(order: {
  brand: string;
  items: OrderItem[];
  subtotal: string;
  /** Formatted fee, "Free", or null when the seller confirms it. */
  delivery: string | null;
  total: string;
  customer: OrderCustomer;
}) {
  const { customer } = order;
  return [
    `New order — ${order.brand}`,
    "",
    ...order.items.map((item) => `• ${item.quantity} × ${item.name} — ${item.color}, size ${item.size} — ${item.total}`),
    "",
    `Subtotal: ${order.subtotal}`,
    `Delivery: ${order.delivery ?? "to be confirmed"}`,
    `Total: ${order.total}${order.delivery === null ? " + delivery" : ""}`,
    "",
    `Name: ${customer.name.trim()}`,
    `Phone: ${customer.phone.trim()}`,
    `City: ${customer.city.trim()}`,
    `Address: ${customer.address.trim()}`,
    ...(customer.note.trim() ? [`Note: ${customer.note.trim()}`] : []),
  ].join("\n");
}

export const whatsappLink = (number: string, message: string) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const TUNISIAN_GOVERNORATES = [
  "Ariana", "Béja", "Ben Arous", "Bizerte", "Gabès", "Gafsa", "Jendouba", "Kairouan", "Kasserine", "Kébili", "Le Kef",
  "Mahdia", "La Manouba", "Médenine", "Monastir", "Nabeul", "Sfax", "Sidi Bouzid", "Siliana", "Sousse", "Tataouine",
  "Tozeur", "Tunis", "Zaghouan",
];
