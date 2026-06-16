import './globals.css';
import Nav from '../components/Nav';

export const metadata = {
  title: 'Swastha MVP',
  description: 'Mental wellness therapy booking MVP'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="min-h-screen px-4 py-8 sm:px-8">{children}</main>
      </body>
    </html>
  );
}
