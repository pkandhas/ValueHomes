import ServicesTemplate from "@/components/ui/ServicesTemplate";
import { servicesTemplateData } from "@/components/Constant";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bathroom Renovations | Value Homes",
  description: "Create your dream bathroom with our professional renovation services.",
};

export default function Page() {
  return <ServicesTemplate pageData={servicesTemplateData.bathroom} />;
}
