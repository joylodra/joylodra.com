import "./globals.css";

export const metadata = {
  title: "Joy Lodra",
  description:
    "Joy Lodra, co-founder and CEO of Seefluencer. Explore his work in education, services, SaaS, and creator talent management.",
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
