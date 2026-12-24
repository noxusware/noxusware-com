import SocialPage from "@/components/services/SocialPage";
import { route } from "@/components/routes/route";

const { Route, generateMetadata } = route("social", SocialPage);

export { Route as default, generateMetadata };
