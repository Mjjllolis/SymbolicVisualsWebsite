// Photo library: one to three frames from each of the ~100 most recent
// Pixieset collections (headshot sessions left out), saved at 1600px on the
// long edge in /public/images/library. Files are named <category>-<album>-<n>.
//
// Alt text describes the picture, never the client. Use `pic("id")` anywhere on
// the site; only the photos below are curated so far. The rest of the folder
// is available to add here as pages need them.

import type { Photo } from "@/lib/portfolio";
import { OWNER_NAME } from "@/lib/site";

/** The owner's portrait (not from a client gallery; still served by Pixieset). */
export const ABOUT: Photo = {
  src: "https://images-pw.pixieset.com/site/N4mzyK/mek6dm/IMG_3593-b6b1afc3-1000.jpg",
  alt: `${OWNER_NAME}, Baton Rouge photographer and videographer, leaning against a wall with his camera gear`,
};

type Entry = { alt: string; orientation: "portrait" | "landscape" };

const P = "portrait" as const;
const L = "landscape" as const;

export const LIBRARY = {
  // Bridals
  "bridal-erins-1": { alt: "Bride in a long veil framed by a vine-covered garden arch", orientation: L },
  "bridal-erins-3": { alt: "Bride on a shaded lawn with her veil trailing behind her", orientation: L },
  "bridal-scotts-1": { alt: "Bride on a wooden pavilion with a cathedral-length train", orientation: P },
  "bridal-victorias-3": { alt: "Bride at the foot of a sweeping double staircase", orientation: P },

  // Weddings
  "wedding-jaelah-x-lucas-1": { alt: "Couple exchanging vows in late-afternoon light", orientation: L },
  "wedding-jaelah-x-lucas-2": { alt: "Couple holding hands during an outdoor ceremony", orientation: L },
  "wedding-jessicas-1": { alt: "Bride walking toward her guests on a stone terrace", orientation: L },
  "wedding-jessicas-2": { alt: "Outdoor ceremony at the end of a garden walkway", orientation: P },
  "wedding-marissa-x-dylan-1": { alt: "Groom in a green suit kissing the bride under the trees", orientation: L },
  "wedding-marissa-x-dylan-2": { alt: "Black-and-white photo of the newlyweds walking away together", orientation: L },
  "wedding-mcadams-1": { alt: "Bridesmaid walking down a candlelit church aisle", orientation: P },
  "wedding-sarahs-1": { alt: "Wedding party at the doorway of a brick chapel", orientation: L },
  "wedding-sarahs-2": { alt: "Couple facing each other on a wide green lawn", orientation: L },
  "wedding-the-gaspies-1": { alt: "Bride in a full ball gown holding hands with the groom at a vine-covered altar", orientation: L },
  "wedding-the-gaspies-2": { alt: "First dance beneath draped fabric and chandeliers", orientation: L },
  "wedding-averetts-1": { alt: "Bride and groom sharing a quiet moment before the ceremony", orientation: P },
  "wedding-averetts-2": { alt: "Couple cutting a tiered white wedding cake", orientation: L },
  "wedding-bells-4": { alt: "Wedding gown hanging in a window, in black and white", orientation: P },
  "wedding-bells-5": { alt: "Bride hugging her mother as she gets ready", orientation: L },
  "wedding-victorias-1": { alt: "Wedding party framed by white drapes and Spanish moss", orientation: L },

  // Engagements & couples
  "engagement-bells-2": { alt: "Couple in a formal boxwood garden beneath live oaks", orientation: L },
  "engagement-bells-3": { alt: "Groom with his jacket over his shoulder, laughing with his bride", orientation: L },
  "engagement-chau-2": { alt: "Couple on a sunlit lawn with long evening shadows", orientation: P },
  "engagement-chau-3": { alt: "Man lifting his fiancée off the ground in golden light", orientation: P },
  "engagement-jessicas-3": { alt: "Couple walking hand in hand down a shaded path", orientation: L },
  "engagement-jessicas-4": { alt: "Couple leaning against the trunk of an old oak", orientation: P },
  "engagement-malynns-1": { alt: "Couple on a curved boardwalk over a garden pond", orientation: P },
  "engagement-pittmans-proposal-1": { alt: "Picnic proposal set up on a grassy terrace", orientation: L },
  "engagement-teagans-1": { alt: "Couple standing in a field of pink flowers", orientation: L },
  "engagement-teagans-2": { alt: "Couple kissing in a flower field, holding a bouquet", orientation: L },
  "engagement-leahs-anniversary-1": { alt: "Couple celebrating their anniversary under the oaks", orientation: P },
  "portrait-restivos-1": { alt: "Man lifting his partner in a tall-grass field at sunset", orientation: P },
  "portrait-restivos-2": { alt: "Couple standing at the edge of a meadow", orientation: L },

  // Families
  "family-paynes-family-1": { alt: "Couple sharing a kiss beneath Spanish moss", orientation: P },
  "family-paynes-family-2": { alt: "Extended family standing together under live oaks", orientation: L },
  "family-lydias-family-1": { alt: "Family seated on a garden bench", orientation: P },
  "family-goose-jon-baby-announcement-1": { alt: "Couple holding an ultrasound strip in the evening sun", orientation: P },
  "family-jessica-aglago-maternity-1": { alt: "Expectant mother in a white off-shoulder gown", orientation: P },

  // Seniors & graduates
  "senior-enlows-1": { alt: "Senior in a red gown backlit by the setting sun", orientation: P },
  "senior-enlows-2": { alt: "Senior seated at the end of a vine-covered arbor tunnel", orientation: L },
  "senior-anna-x-andrew-1": { alt: "Senior in a white lattice gazebo", orientation: L },
  "senior-anna-x-andrew-2": { alt: "Two seniors standing together beneath mossy oaks", orientation: P },
  "senior-brenna-dyllan-2": { alt: "Senior sitting on a tree stump by a split-rail fence", orientation: L },
  "senior-brenna-dyllan-3": { alt: "Senior in a floral dress seated among tall grasses", orientation: L },
  "senior-carters-1": { alt: "Senior leaning on a weathered wooden fence", orientation: P },
  "senior-carters-2": { alt: "Senior relaxing on the grass in a quiet park", orientation: L },
  "senior-dianas-1": { alt: "Graduate tossing her cap into the air on a shaded path", orientation: P },
  "senior-dianas-2": { alt: "Smiling senior in a white dress on campus", orientation: P },
  "senior-elizabeths-1": { alt: "Senior in a white dress on a campus lawn", orientation: L },
  "senior-elyses-1": { alt: "Graduate walking down the steps of a columned building", orientation: P },
  "senior-isabelles-1": { alt: "Senior in a cream sweater seated on brick steps", orientation: P },
  "senior-isabelles-2": { alt: "Senior in a white dress on a tree-lined gravel lane", orientation: L },
  "senior-juliannas-1": { alt: "Graduate standing on an oak-lined path", orientation: L },
  "senior-judis-1": { alt: "Graduate in a purple gown walking through a stone arcade", orientation: P },
  "senior-nguyen-2": { alt: "Senior beneath a white stucco archway", orientation: L },
  "senior-nguyen-3": { alt: "Senior in a white dress walking across a green lawn", orientation: P },
  "senior-thus-1": { alt: "Graduate resting her arms on a mossy rock", orientation: L },
  "senior-thus-2": { alt: "Graduate reflected in a garden pond", orientation: P },
  "senior-tina-davis-2": { alt: "Graduate holding gold letters under a live oak", orientation: L },
  "senior-aubreys-1": { alt: "Senior walking two small dogs down a tree-lined path", orientation: L },
  "senior-abbys-2": { alt: "Graduate in her gown sitting on steps with her bulldog", orientation: P },
  "senior-kyas-2": { alt: "Graduate in a white gown holding her stole", orientation: P },
} satisfies Record<string, Entry>;

export type LibraryId = keyof typeof LIBRARY;

export function pic(id: LibraryId): Photo & { orientation: Entry["orientation"] } {
  const e: Entry = LIBRARY[id];
  return { src: `/images/library/${id}.jpg`, alt: e.alt, orientation: e.orientation };
}

/** Every curated photo whose id starts with one of these categories, e.g. "wedding". */
export function byCategory(...cats: string[]): Photo[] {
  return (Object.keys(LIBRARY) as LibraryId[])
    .filter((id) => cats.some((c) => id.startsWith(`${c}-`)))
    .map(pic);
}
