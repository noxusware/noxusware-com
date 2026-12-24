import { route } from "@/components/routes/route";
import ShopPage from "@/components/services/ShopPage";

const { Route, generateMetadata } = route("shop", ShopPage);

export { Route as default, generateMetadata };
