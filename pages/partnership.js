import Layout from "../components/Layout";
import Hero from "../components/Hero";
import PageRenderer from "../components/PageRenderer";
import data from "../data/partnership.json";

export default function Page() {
  return (
    <Layout title={data.title}>
      <Hero hero={data.hero} />
      <PageRenderer sections={data.sections} />
    </Layout>
  );
}
