"use client"; // Kyunki theme toggle browser par hota hai

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// Yeh function hamari poori website ko "Dark Mode" ki knowledge dega
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}