import { pic, type LibraryId } from "@/lib/library";
import { Btn, Pic } from "@/components/home/kit";

const STRIP: LibraryId[] = [
  "engagement-teagans-1",
  "senior-nguyen-3",
  "wedding-sarahs-2",
  "senior-thus-2",
  "family-goose-jon-baby-announcement-1",
];

/**
 * Closing invitation used at the foot of inner pages: a row of photographs with
 * a cream card floating over it, matching the homepage's closing section.
 */
export function CtaBand({
  title = "Let’s make something you’ll keep.",
  lead = "Tell me the date and what you have in mind, and I’ll come back with availability and an exact quote.",
  href = "/contact",
  cta = "Check your date",
}: {
  title?: string;
  lead?: string;
  href?: string;
  cta?: string;
}) {
  return (
    <section className="bg-background py-24">
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {STRIP.map((id, i) => (
          <Pic
            key={id}
            p={pic(id)}
            className={`aspect-[3/4] ${i > 2 ? "hidden sm:block" : ""}`}
            sizes="(min-width: 640px) 20vw, 33vw"
          />
        ))}
      </div>
      <div className="relative mx-6 -mt-24 bg-background p-10 text-center shadow-[0_30px_60px_-30px_rgba(58,46,38,0.45)] sm:mx-auto sm:max-w-xl sm:p-12">
        <h2 className="font-serif text-4xl leading-tight text-espresso sm:text-5xl">{title}</h2>
        <p className="mt-4 text-muted">{lead}</p>
        <div className="mt-8 flex justify-center">
          <Btn href={href}>{cta}</Btn>
        </div>
      </div>
    </section>
  );
}

export default CtaBand;
