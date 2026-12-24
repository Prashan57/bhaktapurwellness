import { InView } from "@/components/motion/InView";
import {
  Eyebrow,
  GradientText,
  SectionHeader,
} from "@/components/ui/SectionHeader";
import { FaArrowRight, FaClock } from "react-icons/fa";

type HourRow = {
  service: string;
  time: string;
  days: string;
  href: string;
};

const OPENING_HOURS: HourRow[] = [
  {
    service: "Gym",
    time: "5:00 AM – 9:00 PM (Sat: 5:00 AM - 7:00 PM)",
    days: "Sun-Fri / Sat",
    href: "/facilities/gym",
  },
  {
    service: "Boxing",
    time: "6:00 AM – 10:00 PM",
    days: "Daily",
    href: "/facilities/boxing",
  },
  {
    service: "Restaurant",
    time: "7:00 AM – 10:00 PM",
    days: "Daily",
    href: "/facilities/restaurant",
  },
  {
    service: "Cafeteria",
    time: "7:00 AM – 9:00 PM",
    days: "Daily",
    href: "/facilities/cafeteria",
  },
  {
    service: "Spa",
    time: "10:00 AM – 7:00 PM",
    days: "Daily",
    href: "/facilities/spa",
  },
  {
    service: "Parlour",
    time: "10:00 AM – 7:00 PM",
    days: "Daily",
    href: "/facilities/beauty-salon",
  },
  {
    service: "Sauna Steam",
    time: "7:00 – 10:00 AM · 4:00 – 8:00 PM",
    days: "Daily",
    href: "/facilities/sauna-steam",
  },
  {
    service: "Heated Pool",
    time: "7:00 – 10:00 AM · 4:00 – 8:00 PM",
    days: "Daily",
    href: "/facilities/pool",
  },
];

export function OpeningHoursSection() {
  return (
    <section
      id="opening-hours"
      aria-labelledby="hours-heading"
      className="section-raised relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="ambient-glow left-1/4 top-0 h-72 w-72 bg-[#fdd693]/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="ambient-glow -right-16 bottom-0 h-72 w-72 bg-[#0a4243]/50 blur-[100px]"
      />

      <div className="container relative z-10">
        <SectionHeader
          eyebrow={
            <Eyebrow icon={<FaClock aria-hidden="true" className="h-4 w-4" />}>
              Opening Hours
            </Eyebrow>
          }
          title={
            <span id="hours-heading">
              Plan Your <GradientText>Visit</GradientText>
            </span>
          }
          intro="Every service is open seven days a week: here is exactly when you can enjoy each one."
        />

        <InView>
          <div className="overflow-x-auto rounded-3xl border border-[#fdd693]/20 bg-[#041a1b]/90 shadow-[inset_0_1px_0_0_rgba(253,214,147,0.12),0_30px_70px_-20px_rgba(0,0,0,0.75)]">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <caption className="sr-only">
                Service opening and closing times
              </caption>
              <thead>
                <tr className="border-b border-[#fdd693]/20 bg-[#0a4243]/60">
                  <th
                    scope="col"
                    className="px-6 py-4 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-[#fdd693]/90 sm:px-8"
                  >
                    Services
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-[#fdd693]/90 sm:px-8"
                  >
                    Opening – Closing Time
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-right text-[0.65rem] font-bold uppercase tracking-[0.22em] text-[#fdd693]/90 sm:px-8"
                  >
                    Opening Days
                  </th>
                </tr>
              </thead>
              <tbody>
                {OPENING_HOURS.map((row, i) => (
                  <tr
                    key={row.service}
                    className={`group border-b border-white/5 transition-colors last:border-b-0 hover:bg-[#fdd693]/5 ${
                      i % 2 === 0 ? "bg-transparent" : "bg-white/[0.02]"
                    }`}
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 text-sm font-bold text-white sm:px-8"
                    >
                      <a
                        href={row.href}
                        className="inline-flex items-center gap-2 transition-colors hover:text-[#fdd693]"
                      >
                        {row.service}
                        <FaArrowRight
                          aria-hidden="true"
                          className="h-2.5 w-2.5 text-[#fdd693]/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#fdd693]"
                        />
                      </a>
                    </th>
                    <td className="px-6 py-4 text-sm font-semibold tabular-nums text-[#fdd693] sm:px-8">
                      {row.time}
                    </td>
                    <td className="px-6 py-4 text-right sm:px-8">
                      <span className="inline-flex items-center rounded-full border border-[#fdd693]/25 bg-[#fdd693]/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.15em] text-[#fdd693]">
                        {row.days}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </InView>
      </div>
    </section>
  );
}
