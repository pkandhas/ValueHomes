import ServicesTemplate from "@/components/ui/ServicesTemplate";
import { servicesTemplateData } from "@/components/Constant";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Whole House Renovations | Value Homes",
  description: "Complete home transformation services tailored to your lifestyle.",
};

export default function Page() {
  return <ServicesTemplate pageData={servicesTemplateData.wholeHouse} />;
}
