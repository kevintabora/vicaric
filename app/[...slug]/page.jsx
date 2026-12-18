import Site from "../../components/Site";
import { pages, meta } from "../../content/routes";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return Object.keys(pages)
    .slice(1)
    .map((path) => ({ slug: path.slice(1).split("/") }));
}
async function route(params) {
  return "/" + (await params).slug.join("/");
}
export async function generateMetadata({ params }) {
  return meta(await route(params));
}
export default async function Page({ params }) {
  let path = await route(params);
  if (!pages[path]) notFound();
  return <Site path={path} />;
}
