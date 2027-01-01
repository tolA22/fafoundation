import clsx from "clsx";
import { GOOGLE_REVIEW_URL } from "./constant";

interface IShareExperience {
  variant: "button" | "link";
}

const STYLES = {
  button:
    "inline-block bg-[#76AC3C] text-black py-3 px-6 rounded-full text-sm leading-[20.02px] font-aventa_bold",
  link: "block w-max lg:max-w-[130px] xl:max-w-none text-[#FFFFFFE5] leading-[22.88px] text-base font-aventa tracking-tight",
};

const HOVER_STYLES = {
  button: "transition-opacity duration-300 hover:opacity-70",
  link: "transition-all duration-300 hover:text-[#EEA523] hover:underline hover:scale-95",
};

export default function ShareExperience({ variant }: IShareExperience) {
  if (!GOOGLE_REVIEW_URL) {
    return (
      <span
        aria-disabled="true"
        className={clsx(STYLES[variant], "opacity-40 cursor-not-allowed")}
      >
        Share Your Experience
      </span>
    );
  }

  return (
    <a
      href={GOOGLE_REVIEW_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Share your experience on Google (opens in a new tab)"
      className={clsx(STYLES[variant], HOVER_STYLES[variant])}
    >
      Share Your Experience
    </a>
  );
}
