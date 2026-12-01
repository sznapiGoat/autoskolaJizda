import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Czech decimal comma: 5 -> "5,0" */
export function formatRating(value: number) {
  return value.toLocaleString("cs-CZ", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })
}

/** Czech typography: keep one-letter prepositions/conjunctions off the line end */
export function cz(text: string) {
  return text.replace(/(?<=^|[\s(])([kKsSvVzZoOuUaAiI])\s+/g, "$1 ")
}
