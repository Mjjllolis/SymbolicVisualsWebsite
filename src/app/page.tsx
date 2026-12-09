import { pageMetadata } from "@/lib/seo";
import ApertureIntro from "@/components/site/ApertureIntro";
import InstagramFeed from "@/components/site/InstagramFeed";
import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Services from "@/components/home/Services";
import Feature from "@/components/home/Feature";
import About from "@/components/home/About";
import Testimonial from "@/components/home/Testimonial";
import Process from "@/components/home/Process";
import Pricing from "@/components/home/Pricing";
import Closing from "@/components/home/Closing";

export const metadata = pageMetadata({
  title: "Baton Rouge Photographer & Videographer",
  description:
    "Baton Rouge photography and video studio — weddings from $1,200, senior and LSU graduation portraits from $225, plus engagements, families and events.",
  path: "/",
});

/**
 * Homepage. Palette: cream, sand, sage, moss, espresso and a caramel accent;
 * no pure black. Photos come from lib/library.ts, drawn from many sessions.
 */
export default function HomePage() {
  return (
    <>
      <ApertureIntro />
      <Hero />
      <Intro />
      <Services />
      <Feature />
      <InstagramFeed />
      <About />
      <Testimonial />
      <Process />
      <Pricing />
      <Closing />
    </>
  );
}
