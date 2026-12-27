import Link from "next/link";
import Image from "next/image";
import { InView } from "@/components/motion/InView";
import { Button } from "@/components/ui/Button";
import { StateBlock } from "@/components/ui/StateBlock";
import { Eyebrow, GradientText } from "@/components/ui/SectionHeader";
import { TiltCard } from "@/components/ui/TiltCard";
import { EMPTY_STATE_COPY } from "@/constants/copy";
import { IMAGE_ALT } from "@/data/imageAlt";
import { OFFERS, type Offer } from "@/data/offers";
import { FaArrowRight, FaTags } from "react-icons/fa";
import { FiCalendar } from "react-icons/fi";
import { GiLotus } from "react-icons/gi";
import { MdWorkspacePremium } from "react-icons/md";

/**
 * Offers page - current package & facility offers straight from
 * `src/data/offers.ts`. An empty (or null) array renders the shared
 * empty state instead.
 */
export function OffersPage() {
  const offers = OFFERS ?? [];

  return (
    <div className="relative overflow-hidden bg-[#041a1b] text-white">
      {/* Hero */}
      <section
        aria-labelledby="offers-title"
        className="relative flex min-h-[68vh] items-end overflow-hidden"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/gallery/spa-treatment.jpg"
            alt={IMAGE_ALT["/images/gallery/spa-treatment.jpg"] ?? "Spa treatment"}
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
                Offers
              </span>
            </nav>

            <Eyebrow icon={<FaTags aria-hidden="true" className="h-4 w-4" />}>
              Special Offers &amp; Deals
            </Eyebrow>

            <h1
              id="offers-title"
              className="mt-6 max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-tighter sm:text-6xl md:text-7xl"
            >
              More Wellness,{" "}
              <GradientText>Better Value.</GradientText>
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              Seasonal discounts, package bundles, and member-only deals
              across our facilities, all in one place. Claim any offer with a
              quick message to our team.
            </p>
          </InView>
        </div>
      </section>

      {/* Offers grid */}
      <section
        aria-labelledby="offers-heading"
        className="relative overflow-hidden py-20 md:py-24"
      >
        <div
          aria-hidden="true"
          className="ambient-glow -right-20 top-1/3 h-72 w-72 bg-[#fdd693]/10 blur-[100px]"
        />

        <div className="container relative z-10">
          <InView className="mx-auto mb-12 max-w-3xl text-center">
            <h2
              id="offers-heading"
              className="text-3xl font-extrabold tracking-tight md:text-5xl"
            >
              Current <GradientText>Offers.</GradientText>
            </h2>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              {offers.length > 0
                ? "Pick an offer and mention it when you book; our team will confirm the details."
                : "Offers appear here as soon as they launch."}
            </p>
          </InView>

          {offers.length === 0 ? (
            <InView>
              <StateBlock
                icon={<FaTags aria-hidden="true" />}
                title={EMPTY_STATE_COPY.offersNone}
                body={EMPTY_STATE_COPY.offersNoneHint}
                action={
                  <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                    <Button href="/#pricing" size="sm">
                      View Memberships
                      <FaArrowRight aria-hidden="true" className="h-3 w-3" />
                    </Button>
                    <Button href="/#contact" size="sm" variant="outline">
                      Contact Us
                    </Button>
                  </div>
                }
              />
            </InView>
          ) : (
            <ul
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3"
              aria-label="Current offers"
            >
              {offers.map((offer, i) => (
                <li key={offer.id} className="h-full">
                  <InView delay={Math.min(i * 70, 350)} className="h-full">
                    <OfferCard offer={offer} />
                  </InView>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Memberships CTA */}
      <section
        aria-labelledby="offers-cta-heading"
        className="relative overflow-hidden py-20 md:py-24"
      >
        <div className="container relative z-10">
          <InView>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#fdd693] to-[#f3be6a] px-7 py-14 text-center shadow-[0_40px_90px_-30px_rgba(253,214,147,0.35)] sm:p-16">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(600px_circle_at_20%_20%,rgba(255,255,255,0.35),transparent_45%)]"
              />
              <div className="relative z-10 mx-auto max-w-2xl">
                <h2
                  id="offers-cta-heading"
                  className="text-3xl font-extrabold tracking-tight text-[#0a4243] md:text-5xl"
                >
                  Not After a Deal?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#0a4243]/80 sm:text-base">
                  Explore every membership plan, including gym, cardio, Zumba,
                  kickboxing, locker, sauna and pool, and pick the duration that fits you.
                </p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/#pricing"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#0a4243] px-8 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-[#fdd693] shadow-lg shadow-black/20 transition-colors hover:bg-[#062324]"
                  >
                    View Memberships
                    <FaArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#0a4243] px-8 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-[#0a4243] transition-colors hover:bg-[#0a4243] hover:text-[#fdd693]"
                  >
                    Ask a Question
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

/** One offer card - badge, description, applies-to chips, validity, claim CTA. */
function OfferCard({ offer }: { offer: Offer }) {
  return (
    <TiltCard className="h-full">
      <article
        className={`card card-hover flex h-full flex-col p-7 sm:p-8 ${
          offer.featured ? "border-2 border-[#fdd693]" : ""
        }`}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="rounded-full border border-[#fdd693]/30 bg-black/30 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-[#fdd693]">
            {offer.tag}
          </span>
          {offer.featured ? (
            <span className="inline-flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#f3be6a]">
              <MdWorkspacePremium aria-hidden="true" className="h-4 w-4" />
              Highlighted
            </span>
          ) : null}
        </div>

        <h3 className="text-xl font-extrabold tracking-tight text-white">
          {offer.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
          {offer.description}
        </p>

        {offer.appliesTo?.length ? (
          <ul
            className="mt-5 flex flex-wrap gap-2"
            aria-label={`${offer.title} applies to`}
          >
            {offer.appliesTo.map((packageName) => (
              <li
                key={packageName}
                className="inline-flex items-center gap-2 rounded-full border border-[#fdd693]/25 bg-[#062324]/80 px-4 py-2 text-xs font-semibold text-slate-200"
              >
                <GiLotus
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-[#fdd693]"
                />
                {packageName}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          {offer.validUntil ? (
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
              <FiCalendar aria-hidden="true" className="h-3.5 w-3.5 text-[#fdd693]" />
              {offer.validUntil}
            </span>
          ) : (
            <span />
          )}
          <Button href="/#contact" size="sm">
            Claim Offer
            <FaArrowRight aria-hidden="true" className="h-3 w-3" />
          </Button>
        </div>
      </article>
    </TiltCard>
  );
}

export default OffersPage;
