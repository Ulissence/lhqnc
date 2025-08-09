// src/app/layout.tsx
import './globals.css';

export const metadata = {
  title: 'Las Historias Que Nos Contamos',
  description: 'Reescribe tu historia',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
