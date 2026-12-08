import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Prose } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy policy",
  description: "Privacy policy for the Learn Sharada website and the Sharada Keyboard app: no accounts, no cookies, no ads, anonymous visit counts only, and nothing you type is collected.",
  path: "/privacy/",
  og: "privacy",
});

const host = new URL(SITE.url).host;

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy policy">Last updated {SITE.policyDate}.</PageHeader>
      <Prose>
        <p>
          This policy covers the website <strong>{host}</strong> (&ldquo;the website&rdquo;) and the{" "}
          <strong>Sharada Keyboard</strong> app for Android (&ldquo;the app&rdquo;), both made by {SITE.guideAuthor}.
        </p>
        <p className="rounded-xl border-l-4 border-accent bg-accent-soft px-5 py-4">
          <strong>In short:</strong> we don&apos;t collect, store or share any personal information. There are no
          accounts, no cookies and no ads. The website counts visits anonymously so we know which pages are useful.
          Everything you type, draw or create stays on your device.
        </p>

        <h2>The website</h2>
        <h3>What we don&apos;t collect</h3>
        <ul>
          <li>No accounts or sign-up.</li>
          <li>No cookies, local storage or similar technology.</li>
          <li>No advertising, tracking pixels, cross-site tracking or social media scripts.</li>
          <li>Fonts are served from this website itself; your browser doesn&apos;t contact Google or any other font service.</li>
        </ul>
        <h3>What happens to what you type, draw or create</h3>
        <p>
          The transliterator, quizzes, tracing pad, image maker and name cards run entirely in your browser. Text you
          type, drawings you make and images or PDFs you create are never sent to us or anyone else. Quiz scores
          exist only while the page is open and disappear when you leave.
        </p>
        <h3>Anonymous visit statistics</h3>
        <p>
          The website uses Vercel Web Analytics, provided by our host, Vercel, to count page views. For each page you
          open it records the page address, the referring website, and your browser, operating system, device type
          and country, derived from your IP address. It uses no cookies and stores nothing on your device. Visitors
          are counted with a short-lived anonymous hash that is discarded within 24 hours, so it can&apos;t identify
          you or follow you across days or across other websites. The address of a page never contains what you
          type, draw or create, so that is never included. We see only totals, such as the number of visits to each
          page, and use them only to decide what to improve. See{" "}
          <a href="https://vercel.com/docs/analytics/privacy-policy" rel="noopener noreferrer">
            Vercel&apos;s analytics privacy notes
          </a>
          .
        </p>
        <h3>Server logs</h3>
        <p>
          Like any website, the company that hosts it may automatically record standard technical information when
          your browser requests a page, such as your IP address, browser type and the page requested. We use these
          logs, if at all, only to keep the website running and secure. We don&apos;t combine them with other data or
          use them to identify you.
        </p>
        <h3>Links to other websites</h3>
        <p>
          Some pages link to other websites (for example Wikipedia, Unicode or JSTOR). Their own privacy policies apply
          once you follow a link.
        </p>

        <h2>The Sharada Keyboard app</h2>
        <ul>
          <li>
            <strong>No internet access.</strong> The app doesn&apos;t request the internet permission, or any other
            permission, so it cannot send anything off your phone.
          </li>
          <li>
            <strong>Nothing you type is collected or stored.</strong> Keys are turned into text for the app you are typing
            in, and that&apos;s all.
          </li>
          <li>
            <strong>Two settings.</strong> The app saves whether key vibration and key sounds are on, privately on your
            phone. Uninstalling the app deletes them.
          </li>
          <li>
            Android shows a standard warning when you enable any keyboard, saying it could collect what you type. This app
            doesn&apos;t, and without internet access it couldn&apos;t send it anywhere.
          </li>
        </ul>
        <p>
          If you install the app from Google Play, Google handles the download and may collect information under{" "}
          <a href="https://policies.google.com/privacy" rel="noopener noreferrer">
            Google&apos;s privacy policy
          </a>
          , including anonymous crash and performance statistics that Google shares with developers.
        </p>

        <h2>Children</h2>
        <p>
          The website and the app are suitable for all ages and collect no personal information from anyone, including
          children.
        </p>

        <h2>Your rights</h2>
        <p>
          Because we hold no personal information about you, there is nothing to access, correct or delete. If you have
          a question, you are welcome to contact us.
        </p>

        <h2>Changes</h2>
        <p>
          If this policy changes, the new version will be posted on this page with a new date. We will never start
          collecting personal information without saying so clearly here first.
        </p>

        <h2>Contact</h2>
        <p>
          {SITE.contactEmail ? (
            <>
              Email <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
            </>
          ) : (
            <>Use the developer email address shown on the app&apos;s Google Play listing.</>
          )}{" "}
          See also the <Link href="/terms/">terms of use</Link>.
        </p>
      </Prose>
    </>
  );
}
