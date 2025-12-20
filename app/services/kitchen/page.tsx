import ServicesTemplate from "@/components/ui/ServicesTemplate";
import { servicesTemplateData } from "@/components/Constant";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kitchen Renovations | Value Homes",
  description: "Transform your kitchen with our expert renovation services.",
};

export default function Page() {
  return <ServicesTemplate pageData={servicesTemplateData.kitchen} />;
}
