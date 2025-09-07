export const metadata = {
  title: "Bibine Hair and More – Luxury Hair Extensions",
  description: "Luxurious length and volume. Premium wigs, bundles, clip-ins and cosmetics."
};

import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <div className="gradient-ring min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
