import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { AppProviders } from "@/contexts/AppProviders";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";

export const viewport = { themeColor: "#0E63B2" };

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["600", "700"] });

export const metadata = {
  title: {
    default: "TidyRun — Home & auto care in St. John's",
    template: "%s · TidyRun",
  },
  description: "Deep cleaning, car detailing and dump runs in St. John's, NL. See your exact price — tax included — before you book.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${figtree.variable} ${bricolage.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-canvas text-ink">
        <AppProviders>
          <AppShell>{children}</AppShell>
        </AppProviders>
      </body>
    </html>
  );
}
