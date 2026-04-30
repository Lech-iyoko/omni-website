import Nav from "@/components/nav";
import Hero from "@/components/sections/hero";
import WhatIDo from "@/components/sections/what-i-do";
import Approach from "@/components/sections/approach";
import Work from "@/components/sections/work";
import Thinking from "@/components/sections/thinking";
import Contact from "@/components/sections/contact";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhatIDo />
        <Approach />
        <Work />
        <Thinking />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
