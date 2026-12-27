import Link from "next/link";
import Image from "next/image";
import { InView } from "@/components/motion/InView";
import { Button } from "@/components/ui/Button";
import { StateBlock } from "@/components/ui/StateBlock";
import { Eyebrow, GradientText } from "@/components/ui/SectionHeader";
import { TiltCard } from "@/components/ui/TiltCard";
import { COMMON_COPY, EMPTY_STATE_COPY } from "@/constants/copy";
import { CONTACT } from "@/constants/constants";
import { IMAGE_ALT } from "@/data/imageAlt";
import { JOB_OPENINGS, type JobOpening } from "@/data/careers";
import { FaArrowRight, FaBriefcase } from "react-icons/fa";
import { FiCheck, FiCalendar } from "react-icons/fi";
import { GiLotus } from "react-icons/gi";

/**
 * Careers page - job openings & vacancies straight from `src/data/careers.ts`.
 * An empty (or null) array renders the shared empty state instead.
 */
export function CareersPage() {
  const openings = JOB_OPENINGS ?? [];

  return (
    <div className="relative overflow-hidden bg-[#041a1b] text-white">
      {/* Hero */}
      <section
        aria-labelledby="careers-title"
        className="relative flex min-h-[68vh] items-end overflow-hidden"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/gallery/zumba.jpg"
            alt={IMAGE_ALT["/images/gallery/zumba.jpg"] ?? "Bhaktapur Wellness Zumba class poster"}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#041a1b] via-[#0a4243]/55 to-black/45" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#041a1b] to-transparent" />
        </div>

        <div className="container relative z-10 pb-14 pt-36 md:pt-40">
          <InView>
            <nav
              aria-label="Breadcrumb"
              className="mb-7 flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em] text-white/60 sm:text-xs"
            >
              <Link
                href="/"
                className="rounded transition-colors hover:text-[#fdd693]"
              >
                Home
              </Link>
              <span aria-hidden="true" className="h-px w-3 bg-[#fdd693]/60" />
              <span aria-current="page" className="text-[#fdd693]">
                Careers
              </span>
            </nav>

            <Eyebrow icon={<FaBriefcase aria-hidden="true" className="h-4 w-4" />}>
              Careers &amp; Vacancies
            </Eyebrow>

            <h1
              id="careers-title"
              className="mt-6 max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-tighter sm:text-6xl md:text-7xl"
            >
              Do the Work You{" "}
              <GradientText>Love.</GradientText>
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              Join a friendly, professional team bringing fitness, care, and
              dining together under one roof. Browse our open positions below,
              or send us your details and we&apos;ll keep you in mind.
            </p>
          </InView>
        </div>
      </section>

      {/* Openings */}
      <section
        aria-labelledby="openings-heading"
        className="relative overflow-hidden py-20 md:py-24"
      >
        <div
          aria-hidden="true"
          className="ambient-glow -left-20 top-1/4 h-72 w-72 bg-[#0a4243]/50 blur-[100px]"
        />

        <div className="container relative z-10">
          <InView className="mx-auto mb-12 max-w-3xl text-center">
            <h2
              id="openings-heading"
              className="text-3xl font-extrabold tracking-tight md:text-5xl"
            >
              Open <GradientText>Positions.</GradientText>
            </h2>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              {openings.length > 0
                ? `${openings.length} ${openings.length === 1 ? "role" : "roles"} hiring right now. Tap any role to apply.`
                : "New roles are posted here as they open."}
            </p>
          </InView>

          {openings.length === 0 ? (
            <InView>
              <StateBlock
                icon={<FaBriefcase aria-hidden="true" />}
                title={EMPTY_STATE_COPY.careersNone}
                body={EMPTY_STATE_COPY.careersNoneHint}
                action={
                  <Button href="/#contact" size="sm">
                    Get in Touch
                    <FaArrowRight aria-hidden="true" className="h-3 w-3" />
                  </Button>
                }
              />
            </InView>
          ) : (
            <ul
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3"
              aria-label="Job openings"
            >
              {openings.map((opening, i) => (
                <li key={opening.id} className="h-full">
                  <InView delay={Math.min(i * 70, 350)} className="h-full">
                    <JobCard opening={opening} />
                  </InView>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="careers-cta-heading" className="relative py-8">
        <div className="container">
          <InView>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#fdd693] to-[#f3be6a] px-7 py-14 text-center shadow-[0_40px_90px_-30px_rgba(253,214,147,0.35)] sm:p-16">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(600px_circle_at_20%_20%,rgba(255,255,255,0.35),transparent_45%)]"
              />
              <div className="relative z-10 mx-auto max-w-2xl">
                <h2
                  id="careers-cta-heading"
                  className="text-3xl font-extrabold tracking-tight text-[#0a4243] md:text-5xl"
                >
                  Don&apos;t See Your Role?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#0a4243]/80 sm:text-base">
                  We&apos;re always happy to meet passionate people. Send us
                  your details and tell us how you&apos;d contribute.
                </p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={`mailto:${CONTACT.email}?subject=Job Application - Bhaktapur Wellness`}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#0a4243] px-8 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-[#fdd693] shadow-lg shadow-black/20 transition-colors hover:bg-[#062324]"
                  >
                    Email Your Application
                    <FaArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#0a4243] px-8 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-[#0a4243] transition-colors hover:bg-[#0a4243] hover:text-[#fdd693]"
                  >
                    {COMMON_COPY.planVisit}
                  </Link>
                </div>
              </div>
            </div>
          </InView>
        </div>
      </section>
    </div>
  );
}

/** One job opening card - role, badge, description, requirements, apply. */
function JobCard({ opening }: { opening: JobOpening }) {
  const applyHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `Application: ${opening.title}`,
  )}`;

  return (
    <TiltCard className="h-full">
      <article className="card card-hover flex h-full flex-col p-7 sm:p-8">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="rounded-full border border-[#fdd693]/30 bg-black/30 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-[#fdd693]">
            {opening.department}
          </span>
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
            {opening.type}
          </span>
        </div>

        <h3 className="text-xl font-extrabold tracking-tight text-white">
          {opening.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
          {opening.description}
        </p>

        <ul
          className="mt-5 space-y-2.5 border-t border-white/10 pt-5"
          aria-label={`${opening.title} requirements`}
        >
          {opening.requirements.map((requirement) => (
            <li
              key={requirement}
              className="flex items-start gap-2.5 text-sm text-slate-200"
            >
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#fdd693]/25 bg-[#fdd693]/15 text-[#fdd693]">
                <FiCheck aria-hidden="true" className="h-2.5 w-2.5" />
              </span>
              <span className="leading-relaxed">{requirement}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          {opening.salary ? (
            <span className="inline-flex items-center gap-2 rounded-xl border border-[#fdd693]/20 bg-[#041a1b]/70 px-4 py-2 text-xs font-semibold tabular-nums text-[#fdd693]">
              <FiCalendar aria-hidden="true" className="h-3.5 w-3.5" />
              {opening.salary}
            </span>
          ) : (
            <span />
          )}
          <Button href={applyHref} size="sm" variant="outline">
            Apply Now
            <FaArrowRight aria-hidden="true" className="h-3 w-3" />
          </Button>
        </div>
      </article>
    </TiltCard>
  );
}

export default CareersPage;
