import "./globals.css";
export const metadata = {
  title: "Reality Check • Asli atau AI?",
  description:
    "Main kuis foto bersama tim dan temukan petunjuk di balik setiap gambar.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
