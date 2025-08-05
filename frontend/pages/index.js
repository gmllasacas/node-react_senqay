import Layout from "@/components/layout/Layout";
import Section1 from '@/components/sections/Section1';
import Section2 from "@/components/sections/Section2";
import Section3 from "@/components/sections/Section3";
import Section4 from "@/components/sections/Section4";
import Contact from "@/components/sections/Section5";

export default function Index() {
  const backend_host = process.env.REACT_APP_FRONTEND_HOST || 'http://localhost:4000' ;

  return (
    <>
      <Layout siteContentClass="pt0 pb0">
        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
        <Contact 
          backend_host = {backend_host}
        />
      </Layout>
    </>
  )
}