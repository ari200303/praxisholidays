import "./globals.css";

export const metadata = {
  title: "Praxis Holidays — Travel beyond the ordinary",
  description:
    "Thoughtfully curated luxury holidays, designed around the way you want to feel. Discover tailor-made journeys with Praxis Holidays.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
