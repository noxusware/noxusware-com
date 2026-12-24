import LegalPage from "@/components/legal/LegalPage";
import { route } from "@/components/routes/route";

const { Route, generateMetadata } = route("privacy", () => <LegalPage doc="privacy" />);

export { Route as default, generateMetadata };
