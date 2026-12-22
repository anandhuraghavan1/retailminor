import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "@/styles/globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { BasketProvider } from "@/context/BasketContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileNavbar } from "@/components/layout/MobileNavbar";
import { HideOnRoutes } from "@/components/layout/HideOnRoutes";
import { CartDrawer } from "@/components/basket/CartDrawer";
import { FloatingBasket } from "@/components/basket/FloatingBasket";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "RetailMiner — Shop Smarter. Skip the Queue.",
  description: "Smart Basket with Intelligent Recommendation and Trend Analytics.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-hidden">
        <AuthProvider>
          <BasketProvider>
            <CartProvider>
              <HideOnRoutes>
                <Navbar />
              </HideOnRoutes>
              <CartDrawer />
              <main className="flex-1 pb-20 md:pb-0 has-[.elisa]:pb-0">{children}</main>
              <HideOnRoutes>
                <Footer />
                <FloatingBasket />
                <MobileNavbar />
              </HideOnRoutes>
            </CartProvider>
          </BasketProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
