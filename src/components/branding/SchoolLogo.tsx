import Link from "next/link";

import SchoolCrest from "./SchoolCrest";

export default function SchoolLogo() {
  return (
    <Link
      href="/"
      aria-label="Ravenwood International School Home"
      className="inline-flex shrink-0 items-center gap-3"
    >
      <SchoolCrest
        className="h-[58px] w-[50px] text-gold
                   max-sm:h-[45px] max-sm:w-[38px]"
      />

      <div className="flex flex-col">
        <span
          className="font-brand text-[23px]
                     leading-tight tracking-[0.12em]
                     text-gold-light
                     max-sm:text-[17px]"
        >
          RAVENWOOD
        </span>

        <span
          className="font-nav text-[9px]
                     font-medium tracking-[0.22em]
                     text-foreground
                     max-sm:text-[7px]"
        >
          INTERNATIONAL SCHOOL
        </span>
      </div>
    </Link>
  );
}