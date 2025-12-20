import ServicesTemplate from "@/components/ui/ServicesTemplate";
import { servicesTemplateData } from "@/components/Constant";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cleaning Services | Value Homes",
  description: "Professional cleaning services to keep your home spotless and inviting.",
};

export default function Page() {
  return <ServicesTemplate pageData={servicesTemplateData.cleaning} />;
}
