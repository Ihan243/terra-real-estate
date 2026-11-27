import type { Metadata } from "next";
import { cookies } from "next/headers";
import localFont from "next/font/local";
const editorialFont = localFont({
  src: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2",
  variable: "--editorial-font",
  weight: "300 700",
  display: "swap",
  preload: true,
});
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/inter/index.css";
import "./style.css";
export const metadata: Metadata = { robots: { index: false, follow: false } };
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      suppressHydrationWarning
      lang={(await cookies()).get("terra_lang")?.value === "en" ? "en" : "es"}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('terra_intro_seen'))document.documentElement.classList.add('introSeen')}catch{};setTimeout(()=>{const d=document.querySelector('.entrance');if(d&&!d.open)document.documentElement.classList.add('introSeen')},5000)",
          }}
        />
        <noscript>
          <style>
            {
              ".entrance{display:none!important}body :is(main,.siteHeader,footer){visibility:visible!important;display:block!important}"
            }
          </style>
        </noscript>
      </head>
      <body className={editorialFont.variable}>{children}</body>
    </html>
  );
}
