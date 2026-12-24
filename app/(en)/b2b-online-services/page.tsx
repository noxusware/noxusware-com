import B2bPage from "@/components/services/B2bPage";
import { route } from "@/components/routes/route";

const { Route, generateMetadata } = route("b2b", B2bPage);

export { Route as default, generateMetadata };
