import styles from "./styles.css?url";
import { PageMeta } from "./components/PageMeta";
import { PAGE_META } from "./lib/site";

export const Document: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <html lang="en">
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <PageMeta {...PAGE_META.home} />
      <link rel="icon" href="/logo.png" type="image/png" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin=""
      />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Bakbak+One&family=IBM+Plex+Mono:wght@400;500&family=Teko:wght@500;600;700&display=swap"
        precedence="default"
      />
      <link rel="stylesheet" href={styles} />
      <link rel="modulepreload" href="/src/client.tsx" />
    </head>
    <body className="min-h-screen antialiased">{children}</body>
  </html>
);
