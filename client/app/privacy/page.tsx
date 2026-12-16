import PageRenderer from "../components/PageRenderer";
import { pageMetadata } from "../seo";
export const metadata = pageMetadata("privacy");
export default function PrivacyPage() { return <PageRenderer slug="privacy" />; }
