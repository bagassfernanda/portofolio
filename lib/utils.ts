import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function wrapIndex(index: number, length: number) {
  return ((index % length) + length) % length;
}
