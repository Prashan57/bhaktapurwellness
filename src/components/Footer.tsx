import { CONTACT } from "@/constants/constants";
import { FACILITIES } from "@/data/facilities";
import Image from "next/image";
import Link from "next/link";
import {
  FiClock,
  FiFacebook,
  FiInstagram,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/bhaktapur_wellness?psln=MWN5cDlneTJocmdqaw==",
    Icon: FiInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/16QxWsGD6WG/?mibextid=wwXIfr",
    Icon: FiFacebook,
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#fdd693]/15 bg-[#031718] py-14 text-white md:py-16">
      <div
        aria-hidden="true"
        className="ambient-glow left-1/2 top-full h-48 w-[min(50rem,90vw)] -translate-x-1/2 -translate-y-1/3 bg-[#fdd693]/10 blur-[100px]"
      />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-xl"
              aria-label="Bhaktapur Wellness — Home"
            >
              <span className="relative block h-11 w-11 overflow-hidden rounded-full border border-[#fdd693]/50 shadow-lg">
                <Image
                  src="/images/gallery/bw.jpg"
                  alt=""
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[0.65rem] font-bold uppercase tracking-[0.4em] text-[#fdd693]">
                  Bhaktapur
                </span>
                <span className="text-xl font-extrabold tracking-[0.06em] text-white">
                  Wellness
                </span>
                <span className="mt-0.5 text-[0.6rem] font-bold uppercase tracking-[0.22em] text-slate-400">
                  Gym, Restaurant, Parlour &amp; Spa
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Everything you need to feel good, stay active, and enjoy life, all
              under one roof. From a fully equipped gym and relaxing spa to
              professional parlour services and delicious meals, we bring
              fitness, care, and dining together to make your everyday
              experience better.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-slate-300">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#fdd693]"
              />
              Kaushaltar-03, Madhyapur Thimi · Open 7 days a week
            </p>
          </div>

          <nav aria-label="Facilities" className="lg:col-span-3">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#fdd693]">
              Core Facilities
            </h2>
            <ul className="space-y-2.5 text-sm">
              {FACILITIES.map((facility) => {
                const FacilityIcon = facility.icon;
                return (
                  <li key={facility.slug}>
                    <Link
                      href={`/facilities/${facility.slug}`}
                      className="inline-flex items-center gap-2 rounded-md text-slate-300 transition-colors hover:text-[#fdd693]"
                    >
                      <FacilityIcon
                        aria-hidden="true"
                        className="h-4 w-4 text-slate-400"
                      />
                      {facility.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#fdd693]">
              Contact &amp; Hours
            </h2>
            <address className="space-y-3 text-sm not-italic text-slate-300">
              <p className="flex items-center gap-2.5">
                <FiMapPin
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#fdd693]/80"
                />
                {CONTACT.address}
              </p>
              <div className="space-y-2.5">
                {CONTACT.phones.map((phone) => (
                  <p key={phone.href} className="flex items-center gap-2.5">
                    <FiPhone
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#fdd693]/80"
                    />
                    <a
                      href={phone.href}
                      className="rounded tabular-nums transition-colors hover:text-[#fdd693]"
                    >
                      {phone.label}
                    </a>
                  </p>
                ))}
              </div>
              <p className="flex items-center gap-2.5">
                <FiMail
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#fdd693]/80"
                />
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="rounded break-all transition-colors hover:text-[#fdd693]"
                >
                  {CONTACT.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5 border-t border-white/10 pt-3 text-xs">
                <FiClock
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#fdd693]/80"
                />
                <span>
                  <span className="font-semibold text-[#fdd693]">
                    Opening Hours:{" "}
                  </span>
                  {CONTACT.hours}
                </span>
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-xs text-slate-400 sm:flex-row">
          <div className="flex flex-col items-center gap-1.5">
            <p>
              © {new Date().getFullYear()} Bhaktapur Wellness Complex. All
              rights reserved.
            </p>
            {/* <p className="text-[0.65rem] uppercase tracking-[0.18em] text-slate-500">
              Facility photography · Unsplash contributors
            </p> */}
          </div>
          <ul className="flex items-center gap-2" aria-label="Social media">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={`Bhaktapur Wellness on ${label}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-300 transition-colors hover:border-[#fdd693]/40 hover:text-[#fdd693]"
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
