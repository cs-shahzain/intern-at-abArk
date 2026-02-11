import './globals.css';

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <header>
          <h2>Multi Page Blog App</h2>
        </header>
        {children}
       
      </body>
    </html>
  );
}
