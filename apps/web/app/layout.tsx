import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth';
import { Navbar } from '@/components/Navbar';
import { TrackView } from '@/components/TrackView';

export const metadata: Metadata = {
  title: 'Permacultur-ar',
  description:
    'Plataforma de permacultura urbana, social, rural y ambiental. Diagnóstico regenerativo, rutas de práctica, comunidad y impacto. Piloto San Juan.'
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <body className="min-h-screen bg-arena text-carbon antialiased">
        {/* web_visit: anónimo, una vez por sesión (issue #18). */}
        <TrackView event="web_visit" once />
        <AuthProvider>
          <Navbar />
          <main className="mx-auto max-w-3xl px-4 py-6">{children}</main>
          <footer className="mx-auto max-w-3xl px-4 py-8 text-center text-xs text-carbon/50">
            Piloto en San Juan · Diseñá regeneración: desde tu hogar hasta tu territorio.
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
