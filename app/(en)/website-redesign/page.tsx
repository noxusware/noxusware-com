import { route } from "@/components/routes/route";
import RedesignPage from "@/components/services/RedesignPage";

const { Route, generateMetadata } = route("redesign", RedesignPage);

export { Route as default, generateMetadata };
