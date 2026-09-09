import Link from "next/link";
import { Container, Section } from "./Layout";

export function CtaBand({
  title = "Ready to begin?",
  lead = "Tell me what you have in mind — the date, the idea, the vibe — and I'll come back with availability and an exact quote.",
  href = "/contact",
  cta = "Start your session",
}: {
  title?: string;
  lead?: string;
  href?: string;
  cta?: string;
}) {
  return (
    <Section tone="ink">
      <Container className="text-center">
        <h2 className="text-3xl sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-prose leading-relaxed text-white/70">{lead}</p>
        <Link
          href={href}
          className="mt-8 inline-block rounded-full bg-accent px-7 py-3 font-medium text-[#14110d] transition-opacity hover:opacity-90"
        >
          {cta}
        </Link>
      </Container>
    </Section>
  );
}

export default CtaBand;
