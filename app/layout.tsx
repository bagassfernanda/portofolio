import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bagas Satria Fernanda | Character Portfolio",
  description:
    "Interactive futuristic character selection portfolio for Bagas Satria Fernanda, Web Developer.",
  icons: {
    icon: "/images/bsf-logo-raw-clean.png",
    shortcut: "/images/bsf-logo-raw-clean.png",
    apple: "/images/bsf-logo-raw-clean.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const removeExtensionHydrationAttributes = `
    (function () {
      function clean() {
        document.querySelectorAll("[bis_skin_checked]").forEach(function (node) {
          node.removeAttribute("bis_skin_checked");
        });
      }

      clean();

      new MutationObserver(clean).observe(document.documentElement, {
        attributes: true,
        childList: true,
        subtree: true,
        attributeFilter: ["bis_skin_checked"]
      });
    })();
  `;

  return (
    <html lang="id" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Script
          id="remove-extension-hydration-attributes"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: removeExtensionHydrationAttributes }}
        />
        {children}
      </body>
    </html>
  );
}
