import Team from "@/components/routes/Team";
import { route } from "@/components/routes/route";

const { Route, generateMetadata } = route("team", Team);

export { Route as default, generateMetadata };
