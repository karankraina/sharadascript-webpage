import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto max-w-5xl space-y-2 px-4 py-8 text-sm text-muted">
        <p>
          <strong className="text-foreground">No accounts, no cookies, no tracking.</strong> Everything
          runs in your browser and nothing you type is stored or sent anywhere.
        </p>
        <p>
          Sharada text is shown in the Satisar Sharada font by Vinodh Rajan &amp; Sunil Mahnoori
          (SIL Open Font License).{" "}
          <Link href="/resources/" className="underline hover:text-foreground">
            Credits &amp; downloads
          </Link>
        </p>
      </div>
    </footer>
  );
}
