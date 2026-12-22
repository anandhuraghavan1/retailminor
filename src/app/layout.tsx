import type { Metadata } from "next";
import { Italiana, JetBrains_Mono, Poppins } from "next/font/google";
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

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-poppins" });
const italiana = Italiana({ subsets: ["latin"], weight: "400", variable: "--font-italiana" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "RetailMiner — Shop Smarter. Skip the Queue.",
  description: "Smart Basket with Intelligent Recommendation and Trend Analytics.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${italiana.variable} ${jetbrainsMono.variable}`}>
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
