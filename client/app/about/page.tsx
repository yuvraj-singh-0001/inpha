import PageRenderer from "../components/PageRenderer";
import { pageMetadata } from "../seo";
export const metadata = pageMetadata("about");
export default function AboutPage() { return <PageRenderer slug="about" />; }
