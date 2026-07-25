import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Work } from "@/components/Work";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Preloader } from "@/components/Preloader";
import { CustomCursor } from "@/components/motion/CustomCursor";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Asmitha Mallesh — Creative Frontend Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Asmitha Mallesh, aka Ashh — a creative frontend engineer building cinematic interfaces, motion systems and product experiences.",
      },
      { property: "og:title", content: "Asmitha Mallesh — Creative Frontend Engineer" },
      {
        property: "og:description",
        content: "Motion-led frontend portfolio. Selected work, stack, story and contact.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <Preloader />
      <CustomCursor />
      <SmoothScroll />
      <Nav />
      <Hero />
      <About />
      <Work />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
