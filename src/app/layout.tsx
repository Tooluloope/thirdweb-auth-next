import Providers from "./providers";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <main style={{minHeight: "100vh", display: "grid", placeContent: "center"}}>
          <Providers>
            {children}
          </Providers>
        </main>
      </body>
    </html>
  );
}
