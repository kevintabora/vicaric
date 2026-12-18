import Site from "../components/Site";
import { meta } from "../content/routes";
export const metadata = meta("/");
export default function Home() {
  return <Site path="/" />;
}
