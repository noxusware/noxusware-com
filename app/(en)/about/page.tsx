import About from "@/components/routes/About";
import { route } from "@/components/routes/route";

const { Route, generateMetadata } = route("about", About);

export { Route as default, generateMetadata };
