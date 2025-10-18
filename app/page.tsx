import Comp from "@/components/Comp";
import Footer from "@/components/Footer";
import Grid from "@/components/Grid";
import Hero from "@/components/Hero";
import Recentprojects from "@/components/Recentprojects";
import Way from "@/components/Way";
import Work from "@/components/Work";
import GridGlobe from "@/components/ui/GridGlobe";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { navItems } from "@/data/index"
 
export default function Home() {
  return (
    <main className="relative bg-black-100 flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={navItems} />
        <Hero />
        <Grid />
        <Recentprojects />  
        <Work />
        <Way />
+
        <Comp />
        <Footer />
      </div>
    </main>
  );
}
