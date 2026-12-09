import { pic } from "@/lib/library";
import { Btn, Pic } from "./kit";

const HEAD = "Let’s make something you’ll keep.";
const LINE = "Tell us your date and a little about what you’re planning. We’ll come back to you with availability and next steps.";

export default function Closing() {
  return (
    <div className="relative bg-background py-24">
      <div className="grid grid-cols-5 gap-2">
        <Pic p={pic("senior-carters-2")} className="aspect-[3/4]" sizes="20vw" />
        <Pic p={pic("wedding-marissa-x-dylan-2")} className="aspect-[3/4]" sizes="20vw" />
        <Pic p={pic("family-jessica-aglago-maternity-1")} className="aspect-[3/4]" sizes="20vw" />
        <Pic p={pic("engagement-bells-3")} className="aspect-[3/4]" sizes="20vw" />
        <Pic p={pic("senior-brenna-dyllan-2")} className="aspect-[3/4]" sizes="20vw" />
      </div>
      <div className="relative mx-auto -mt-28 max-w-xl bg-background p-10 text-center shadow-[0_30px_60px_-30px_rgba(58,46,38,0.45)] sm:p-12">
        <h2 className="font-serif text-4xl leading-tight text-espresso sm:text-5xl">{HEAD}</h2>
        <p className="mt-4 text-muted">{LINE}</p>
        <div className="mt-8 flex justify-center">
          <Btn href="/contact">Check your date</Btn>
        </div>
      </div>
    </div>
  );
}
