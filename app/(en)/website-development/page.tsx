import Website from "@/components/routes/Website";
import { route } from "@/components/routes/route";

const { Route, generateMetadata } = route("website", Website);

export { Route as default, generateMetadata };
