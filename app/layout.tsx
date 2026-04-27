import type {Metadata} from 'next';
import { Montserrat, Open_Sans } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SITÉRMICA | Ingeniería térmica industrial y eficiencia energética',
  description: 'Diseño, fabricación e implementación de sistemas térmicos industriales, combustión, calderas, hornos, chimeneas, redes de vapor, control de emisiones y eficiencia energética.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es" className={`${montserrat.variable} ${openSans.variable} scroll-smooth`}>
      <body className="font-sans antialiased text-slate-800 bg-white" suppressHydrationWarning>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
