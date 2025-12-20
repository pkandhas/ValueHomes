import ServicesTemplate from "@/components/ui/ServicesTemplate";
import { servicesTemplateData } from "@/components/Constant";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Basement Renovations | Value Homes",
  description: "Maximize your living space with our basement finishing and renovation services.",
};

export default function Page() {
  return <ServicesTemplate pageData={servicesTemplateData.basements} />;
}
