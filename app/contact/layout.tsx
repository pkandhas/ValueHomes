import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us | Value Homes",
    description: "Get in touch with Value Homes for your renovation needs.",
};

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
