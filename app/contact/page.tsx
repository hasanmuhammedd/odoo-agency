import Contact from "@/components/Contact";

export const metadata = {
  title: "Contact Odoo Experts",
  description:
    "Contact us for Odoo development and ERP solutions.",
};

export default function ContactPage() {
  return (
    <main className="pt-20">
      <Contact />
    </main>
  );
}