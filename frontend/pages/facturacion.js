import Layout from "@/components/layout/Layout";
import Hero from '@/components/sections/facturacion/Section1';
import Support from '@/components/sections/facturacion/Section2';
import Features from '@/components/sections/facturacion/Section4';
import Pricing from '@/components/sections/facturacion/Section8';
import Customize from '@/components/sections/facturacion/Section10';
import Contact from "@/components/sections/Section5";

export default function Facturacion() {
  const backend_host = process.env.REACT_APP_BACKEND_HOST || 'http://localhost:4000' ;

  return (
    <>
      <Layout siteContentClass="pt0 pb0">
        <Hero />
        <Support />
        <Features />
        <Pricing />
        <Customize />
        <Contact 
          backend_host = {backend_host}
        />
      </Layout>
    </>
  )
}