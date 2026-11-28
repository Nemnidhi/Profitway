import "../globals.css";
import { mukta } from "@/lib/fonts";

export const metadata = {
  title: { default: "Admin · Profitway", template: "%s · Admin · Profitway" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }) {
  return (
    <html lang="en" className={`${mukta.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-100 text-slate-900">{children}</body>
    </html>
  );
}
