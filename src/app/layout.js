import "./globals.css";

export const metadata = {
  title: "Dilhan Pathum - Portfolio",
  description: "First Class Honours Graduate in Computer Science and Technology. I engineer high-performance distributed systems, scalable microservices, and secure enterprise applications.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="antialiased scroll-smooth" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-900 text-slate-300 font-sans selection:bg-cyan-500/30 selection:text-cyan-50" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
