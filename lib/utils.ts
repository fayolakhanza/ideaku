import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  const numberString = Math.round(price).toString();
  const formattedNumber = numberString.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Rp${formattedNumber}`;
}

