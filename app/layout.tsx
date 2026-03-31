import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Samiksha | Full Stack & Real-time Systems Engineer",
  description:
    "CS undergrad specialising in full-stack development, real-time systems, and ML-powered products.",
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="page-bg min-h-screen text-slate-100">
        {children}
      </body>
    </html>
  );
}
