import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TAYO SUPPORT | Hal meel, toban adeeg",
  description: "Madasha adeegyada ganacsiga, shaqooyinka iyo taageerada macaamiisha ee Soomaaliya.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="so"><body>{children}</body></html>;
}
