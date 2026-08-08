import Head from "next/head";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ title, children }) {
  return (
    <>
      <Head>
        <title>{title ? `${title} — ABC Care 2` : "A Better Childcare 2A"}</title>
      </Head>
      <Header />
      {children}
      <Footer />
    </>
  );
}
