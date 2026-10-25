import { clsx, type ClassValue } from "clsx";

/** Joins class names conditionally: cn("a", isOn && "b") → "a b" */
export const cn = (...inputs: ClassValue[]) => clsx(inputs);
