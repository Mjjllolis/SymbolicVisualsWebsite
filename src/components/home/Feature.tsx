import { pic } from "@/lib/library";
import { Pic, TextLink, price } from "./kit";

// The layout the owner liked: a big photograph, a smaller one overlapping it,
// and a short block of words beside them. No big "view" button: a text link.

const TITLE = "Weddings";
const LINE =
  "Your wedding day goes by fast. We stay close to the moments that matter (the first look, the vows, the dance floor) so you can be fully present and relive every bit of it later.";

export default function Feature() {
  return (
    <div className="bg-background px-6 py-24 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="relative pb-24">
          <Pic p={pic("wedding-victorias-1")} className="aspect-[16/8]" sizes="100vw" />
          <Pic
            p={pic("wedding-bells-5")}
            className="absolute bottom-0 left-[6%] aspect-[4/3] w-[30%] border-[10px] border-background"
            sizes="400px"
          />
          <Pic
            p={pic("wedding-mcadams-1")}
            className="absolute -bottom-6 right-[8%] aspect-[3/4] w-[20%] border-[10px] border-background"
            sizes="300px"
          />
        </div>
        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <h2 className="font-serif text-5xl text-espresso sm:text-6xl">{TITLE}</h2>
          <div>
            <p className="text-muted">{LINE}</p>
            <div className="mt-6">
              <TextLink href="/pricing/weddings">Wedding collections · {price("weddings")}</TextLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
