import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;

export function getArrayProp<T>(data: unknown, prop: string): T[] {
  if (isRecord(data) && Array.isArray(data[prop])) {
    return data[prop] as T[];
  }
  return [];
}
