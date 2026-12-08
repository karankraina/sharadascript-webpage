import Link from "next/link";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto max-w-5xl space-y-2 px-4 py-8 text-sm text-muted">
        <p>
          <strong className="text-foreground">No accounts, no cookies, no ads.</strong> Everything runs in
          your browser and nothing you type is stored or sent anywhere. We count page visits anonymously.
        </p>
        <p>
          Sharada text is shown in the Satisar Sharada font by Vinodh Rajan &amp; Sunil Mahnoori
          (SIL Open Font License).{" "}
          <Link href="/resources/" className="underline hover:text-foreground">
            Credits &amp; downloads
          </Link>
        </p>
        <p>
          Made by {SITE.guideAuthor}.{" "}
          <a href={SITE.twitterUrl} target="_blank" rel="noopener me" className="underline hover:text-foreground">
            Follow {SITE.twitterHandle} on X
          </a>
        </p>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
          <Link href="/privacy/" className="underline hover:text-foreground">
            Privacy policy
          </Link>
          <Link href="/terms/" className="underline hover:text-foreground">
            Terms of use
          </Link>
        </nav>
      </div>
    </footer>
  );
}
