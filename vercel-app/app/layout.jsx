import "./globals.css";

export const metadata = {
  title: "AIVized AI Assistant — Live",
  description:
    "AIVized AI Assistant: answers visitor questions about AIVized's services and books free consultations in chat.",
  icons: { icon: "/assets/aivized-icon.png" }
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#BC542F"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
