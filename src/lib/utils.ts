import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  if (price >= 1000000) {
    const inMillion = price / 1000000;
    // 1 desimal, tanpa ".0" (1.950.000 -> "Rp 2 Jt", bukan "Rp 2.0 Jt").
    return `Rp ${Number(inMillion.toFixed(1))} Jt`;
  }
  return `Rp ${price.toLocaleString("id-ID")}`;
}

/**
 * Build a WhatsApp deep-link.
 * - apartmentName: include the listing title in the opening message
 * - message: full override (highest priority)
 */
export function getWhatsAppUrl(
  phone: string,
  message?: string,
  apartmentName?: string
): string {
  // wa.me butuh format internasional: 0812... -> 62812...
  const digits = phone.replace(/\D/g, "");
  const cleanPhone = digits.startsWith("0") ? "62" + digits.slice(1) : digits;
  let text: string;
  if (message) {
    text = message;
  } else if (apartmentName) {
    text = `Halo, saya tertarik dengan apartemen *${apartmentName}* yang Anda iklankan di SewaApartement.id. Boleh saya tanya lebih lanjut mengenai ketersediaan dan harga?`;
  } else {
    text = "Halo, saya tertarik dengan apartemen yang Anda iklankan di SewaApartement.id. Boleh saya tanya lebih lanjut?";
  }
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}
