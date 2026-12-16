import PageRenderer from "../components/PageRenderer";
import { pageMetadata } from "../seo";
export const metadata = pageMetadata("terms");
export default function TermsPage() { return <PageRenderer slug="terms" />; }
