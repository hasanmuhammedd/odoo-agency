import Portfolio from "@/components/Portfolio";

export const metadata = {
  title: "Odoo Projects Portfolio",
  description:
    "Explore our Odoo ERP projects and business solutions.",
};

export default function PortfolioPage() {
  return (
    <main className="pt-20">
      <Portfolio />
    </main>
  );
}