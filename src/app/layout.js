import './globals.css';
import Header from './components/Header';

export const metadata = {
  title: 'Quiz App',
  description: 'Interactive Quiz Website built with Next.js and Tailwind',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
