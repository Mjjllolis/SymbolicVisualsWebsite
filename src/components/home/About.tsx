import { ABOUT } from "@/lib/library";
import { Btn, Kicker, Pic } from "./kit";

const HELLO = "Hi, I’m Mishawn.";
const P1 =
  "I’m the photographer and videographer behind Symbolic Visuals, based in Baton Rouge. I love the in-between moments: the laugh after the posed shot, the squeeze of a hand, the light coming through the oaks.";
const P2 =
  "My job is to make you comfortable enough that those moments happen, and to be ready when they do. You bring the people; I’ll bring the plan.";

export default function About() {
  return (
    <div className="bg-background px-6 py-24 sm:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Pic p={ABOUT} className="aspect-[4/5] rounded-t-full" />
        <div>
          <Kicker className="text-moss">About</Kicker>
          <h2 className="mt-3 font-serif text-5xl text-espresso sm:text-6xl">{HELLO}</h2>
          <p className="mt-6 text-muted">{P1}</p>
          <p className="mt-4 text-muted">{P2}</p>
          <div className="mt-8">
            <Btn href="/contact">Say hello</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}
