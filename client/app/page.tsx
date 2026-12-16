import { LandingPage } from "./components/PageRenderer";
import { pageMetadata } from "./seo";

export const metadata = pageMetadata("home");

export default function HomePage() {
  return <LandingPage />;
}
