import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '♟️ شطرنج الأساطير 3D | Grandmaster 3D Chess',
  description: 'معارك شطرنج ملحمية بمحرك ثلاثي الأبعاد ومشاهد سينمائية قتالية خارقة',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased min-h-screen bg-[#031020] text-slate-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
