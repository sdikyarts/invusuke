import { Board, collage as css } from "@/components/collage/collage";
import { CaseStudies } from "@/components/home/case-studies";
import { Footer } from "@/components/home/footer";
import { Hero } from "@/components/home/hero";
import { Interests } from "@/components/home/interests";
import { Practice } from "@/components/home/practice";
import { Projects } from "@/components/home/projects";
import { Who } from "@/components/home/who";
import { SiteMenu } from "@/components/site-menu";

export default function Home() {
  return (
    <Board>
      <SiteMenu />
      <div className={css.snug}>
        <main>
          <Hero />
          <Projects />
          <CaseStudies />
          <Practice />
          <Who />
          <Interests />
        </main>
        <Footer />
      </div>
    </Board>
  );
}
