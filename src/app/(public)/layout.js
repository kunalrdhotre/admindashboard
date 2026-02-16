import "../globals.css";

export const metadata = {
  title: "Coding Savvy | Login",
};

export default function PublicLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100 flex items-center justify-center">
        {children}
      </body>
    </html>
  );
}
