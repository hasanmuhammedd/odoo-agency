import Services from "@/components/Services";

export const metadata = {
  title: "Odoo Services",
  description:
    "Odoo development, customization, integration and ERP solutions.",
};

export default function ServicesPage() {
  return (
    <main className="pt-20">
      <Services />
    </main>
  );
}
