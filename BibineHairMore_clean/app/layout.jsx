import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Bibine Hair & More",
  description: "Boutique premium de perruques, bundles & accessoires.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-[#0d0d0d] text-white antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
