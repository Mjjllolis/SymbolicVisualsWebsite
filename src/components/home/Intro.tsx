import { Kicker } from "./kit";

const P1 =
  "Symbolic Visuals is a photography and video studio in Baton Rouge. We photograph weddings, seniors, engagements and families, mostly outdoors, under the oaks and in the soft Louisiana light.";

export default function Intro() {
  return (
    <div className="bg-background px-6 py-24 text-center sm:px-10">
      <Kicker className="text-moss">Welcome</Kicker>
      <p className="mx-auto mt-6 max-w-4xl font-serif text-3xl leading-snug text-espresso sm:text-[2.6rem]">
        We make photographs you’ll want on the wall, not just on your phone, of people, places and the
        quiet moments in between.
      </p>
      <p className="mx-auto mt-8 max-w-2xl text-muted">{P1}</p>
    </div>
  );
}
