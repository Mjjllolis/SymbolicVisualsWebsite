import { type LibraryId } from "@/lib/library";
import { Kicker } from "./kit";

const STEPS: { t: string; d: string; photo: LibraryId }[] = [
  {
    t: "Say hello",
    d: "Send a note with your date and what you have in mind. We’ll check availability and send over the details.",
    photo: "engagement-pittmans-proposal-1",
  },
  {
    t: "Plan it together",
    d: "We pick the location, the time of day and the outfits, and talk through anything you’re nervous about.",
    photo: "senior-anna-x-andrew-1",
  },
  {
    t: "Enjoy the day",
    d: "Easy direction, plenty of real moments, and no stiff posing. It goes by faster than you’d think.",
    photo: "engagement-chau-3",
  },
  {
    t: "Get your gallery",
    d: "Your edited photographs arrive in a private online gallery, ready to download, share and print.",
    photo: "family-lydias-family-1",
  },
];

const Head = ({ light = false, center = false }: { light?: boolean; center?: boolean }) => (
  <div className={center ? "text-center" : ""}>
    <Kicker className={light ? "text-sage" : "text-moss"}>How it works</Kicker>
    <h2 className={`mt-3 font-serif text-4xl sm:text-5xl ${light ? "" : "text-espresso"}`}>
      Four easy steps
    </h2>
  </div>
);

export default function Process() {
  return (
    <div className="bg-espresso px-6 py-20 text-sand sm:px-10">
      <div className="mx-auto max-w-6xl">
        <Head light center />
        <ol className="mt-14 grid gap-px overflow-hidden bg-sand/15 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.t} className="bg-espresso p-8">
              <p className="font-serif text-4xl italic text-sienna">{i + 1}.</p>
              <h3 className="mt-4 font-serif text-2xl text-background">{s.t}</h3>
              <p className="mt-3 text-sm text-sand/75">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
