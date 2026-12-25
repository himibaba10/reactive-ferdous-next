import { createPageMetadata } from "@/lib/seo";
import WebDevelopment from "./WebDevelopmentContent";

export const metadata = createPageMetadata({
  title: "Web Development | Custom Apps & WordPress | Ferdous",
  description:
    "Fast WordPress, WooCommerce and Next.js development by Ferdous Ahmed, for businesses and white-label for agencies.",
  path: "/services/web-development",
});

export default function WebDevelopmentPage() {
  return <WebDevelopment />;
}
