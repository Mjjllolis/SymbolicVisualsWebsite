import { pic } from "@/lib/library";
import { Btn, Kicker, Pic, TextLink } from "./kit";

const LINE = "Honest, beautiful photographs of the days that matter.";
const SUB =
  "Weddings, senior portraits and love stories across Baton Rouge and South Louisiana, photographed with a calm hand and an eye for natural light.";

export default function Hero() {
  return (
    <div className="relative h-[92vh] min-h-[560px] text-background">
      <Pic p={pic("engagement-bells-2")} className="absolute inset-0" sizes="100vw" priority />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/85 via-espresso/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-6 pb-16 sm:px-10">
        <Kicker>Baton Rouge photographer &amp; videographer</Kicker>
        <h1 className="mt-4 max-w-xl font-serif text-5xl leading-[1.02] sm:text-6xl">{LINE}</h1>
        <p className="mt-5 max-w-xl text-background/85">{SUB}</p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Btn href="/contact">Check your date</Btn>
          <TextLink href="/portfolio">See the work</TextLink>
        </div>
      </div>
    </div>
  );
}
