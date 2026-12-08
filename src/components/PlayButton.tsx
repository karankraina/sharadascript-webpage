import { SITE } from "@/lib/site";

/** Link to the keyboard on Google Play. */
export function PlayButton() {
  return (
    <a
      href={SITE.keyboardUrl}
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2.5 rounded-lg bg-accent px-5 py-2.5 font-medium text-white hover:opacity-90 dark:text-black"
    >
      <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden fill="currentColor">
        <path d="M1.2.3C.8.6.5 1.1.5 1.8v16.4c0 .7.3 1.2.7 1.5l9.3-9.7L1.2.3zm10.6 8.4L3.6 1 14 7l-2.2 1.7zm0 2.6L14 13 3.6 19l8.2-7.7zM15.3 7.8l2.3 1.3c.8.5.8 1.3 0 1.8l-2.3 1.3-2.5-2.2 2.5-2.2z" />
      </svg>
      Get it on Google Play
    </a>
  );
}
