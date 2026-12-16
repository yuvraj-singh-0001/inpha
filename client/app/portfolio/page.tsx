import PageRenderer from "../components/PageRenderer";
import { pageMetadata } from "../seo";
export const metadata = pageMetadata("portfolio");
export default function PortfolioPage() { return <PageRenderer slug="portfolio" />; }
