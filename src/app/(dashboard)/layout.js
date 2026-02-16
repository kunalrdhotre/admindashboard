import './globals.css';
import Sidebar from '@/components/ui/Sidebar';
import Header from '@/components/ui/Header';
/*import Footer from '@/components/ui/Footer';*/

export const metadata = {
  title: 'Coding Savvy Dashboard',
  description: 'Admin dashboard for Coding Savvy',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex h-screen bg-gray-100">
        <Sidebar />

        {/* Content area */}
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 overflow-y-auto p-6">{children}</main>
         
        </div>
      </body>
    </html>
  );
}
