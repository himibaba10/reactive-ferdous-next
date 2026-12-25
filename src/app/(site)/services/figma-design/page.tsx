import { createPageMetadata } from "@/lib/seo";
import FigmaDesign from "./FigmaDesignContent";

export const metadata = createPageMetadata({
  title: "Figma UI/UX Design | Ferdous",
  description:
    "UI/UX design in Figma for web and mobile apps: wireframes, prototypes and design systems ready for developers.",
  path: "/services/figma-design",
});

export default function FigmaDesignPage() {
  return <FigmaDesign />;
}
