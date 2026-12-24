import LegalPage from "@/components/legal/LegalPage";
import { route } from "@/components/routes/route";

const { Route, generateMetadata } = route("terms", () => <LegalPage doc="terms" />);

export { Route as default, generateMetadata };
