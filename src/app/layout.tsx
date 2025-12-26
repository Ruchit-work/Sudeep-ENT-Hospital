import type { Metadata } from "next";
import ScriptLoader from "./components/ScriptLoader";
import JQueryInitializer from "./components/JQueryInitializer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sudeep ENT Hospital - Medical Healthcare",
  description: "Medcity - Medical Healthcare HTML5 Template",
  icons: {
    icon: "/images/favicon/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&family=Roboto:wght@400;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://use.fontawesome.com/releases/v5.15.3/css/all.css"
        />
        <link rel="stylesheet" href="/css/libraries.css" />
        <link rel="stylesheet" href="/css/style.css" />
      </head>
      <body>
        <div className="wrapper">
          {children}
        </div>
        <ScriptLoader />
        <JQueryInitializer />
      </body>
    </html>
  );
}
