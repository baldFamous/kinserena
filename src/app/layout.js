import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Clínica de Kinesiología | Recupera tu movilidad sin dolor en La Serena",
  description: "Kinesiología avanzada y personalizada en La Serena y Coquimbo. Atención de dolor lumbar, rehabilitación post-cirugía y lesiones deportivas.",
  keywords: "Kinesiólogo en La Serena, Rehabilitación física Coquimbo, Atención domiciliaria kinesiología, dolor lumbar, lesiones deportivas, rehabilitación",
  openGraph: {
    title: "Clínica de Kinesiología | Recupera tu movilidad sin dolor en La Serena",
    description: "Kinesiología avanzada y personalizada en La Serena y Coquimbo.",
    url: "https://tudominio.cl",
    siteName: "Clínica Kinésica La Serena",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${inter.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-full flex flex-col bg-background-light text-text-dark">
        {children}
      </body>
    </html>
  );
}
