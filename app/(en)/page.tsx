import Home from "@/components/routes/Home";
import { route } from "@/components/routes/route";

const { Route, generateMetadata } = route("home", Home);

export { Route as default, generateMetadata };
