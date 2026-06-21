export const Document: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <html lang="en">
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>Learning Journey OS</title>
      <link rel="modulepreload" href="/src/client.tsx" />
    </head>
    <body>{children}</body>
  </html>
);
