import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Prose } from "@/components/Prose";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Terms of use",
  description: "Terms of use for the Learn Sharada website, its downloads and the Sharada Keyboard and Learn Sharada apps: free to use, provided as is, and the images you make are yours.",
  path: "/terms/",
  og: "terms",
});

const host = new URL(SITE.url).host;

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms of use">Last updated {SITE.policyDate}.</PageHeader>
      <Prose>
        <p>
          These terms apply to the website <strong>{host}</strong>, the files offered for download on it, and the{" "}
          Android apps <strong>Sharada Keyboard</strong> and <strong>Learn Sharada</strong> (&ldquo;the apps&rdquo;). By using them you agree to these terms. If you don&apos;t
          agree, please don&apos;t use them.
        </p>

        <h2>Free to use</h2>
        <p>
          The website, its lessons and tools, and the apps are free, for personal, educational and community use. There
          are no accounts and no payments.
        </p>

        <h2>Things you create are yours</h2>
        <p>
          Text you transliterate, drawings you make, and images, PDFs and name cards you create with the website belong
          to you. You may use, share, print and publish them freely, including commercially. No credit is required,
          though a mention of {host} is always appreciated. The Satisar Sharada font used in them is licensed under the
          SIL Open Font License, which allows this.
        </p>

        <h2>Our content</h2>
        <ul>
          <li>
            The lessons, text, illustrations and design of the website, and the beginner&apos;s guide PDF, are ©{" "}
            {SITE.guideAuthor}. You may print and share them for personal and educational, non-commercial use, provided
            you don&apos;t remove the credit. For other uses, please ask first.
          </li>
          <li>
            The <strong>Satisar Sharada</strong> font is by Vinodh Rajan &amp; Sunil Mahnoori and is licensed under the{" "}
            <a href="/downloads/SatisarSharada-OFL.txt">SIL Open Font License 1.1</a>.
          </li>
          <li>Works by others that we cite or link to, such as Grierson&apos;s 1916 article, belong to their owners.</li>
        </ul>

        <h2>Use it kindly</h2>
        <p>
          Please don&apos;t try to disrupt the website, overload it, or copy it wholesale to present as your own. Please
          don&apos;t redistribute modified versions of the apps or their downloads under our name.
        </p>

        <h2>Accuracy</h2>
        <p>
          We take care to make the lessons and tools accurate, but Sharada has a long history with regional and period
          variation, and automatic transliteration, especially of names spelled in English, can&apos;t always be right.
          Please check anything important, such as text for a printed certificate, an engraving or a tattoo, with someone
          who reads Sharada. Corrections are very welcome.
        </p>

        <h2>The apps and downloads</h2>
        <p>
          The apps are available only on Google Play. Please don&apos;t install copies from other sources. Google
          Play&apos;s terms also apply to the download. The Learn Sharada app shows this website, so these terms apply
          to it in the same way.
        </p>

        <h2>No warranty</h2>
        <p>
          The website, downloads and app are provided &ldquo;as is&rdquo;, without warranties of any kind. To the extent
          the law allows, {SITE.guideAuthor} is not liable for any loss or damage arising from their use. Nothing in these
          terms limits rights you have under the law that can&apos;t be excluded.
        </p>

        <h2>Changes</h2>
        <p>
          We may update these terms. The current version is always on this page, with its date. Continuing to use the
          website or apps after a change means you accept the new terms.
        </p>

        <h2>Contact</h2>
        <p>
          {SITE.contactEmail ? (
            <>
              Email <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
            </>
          ) : (
            <>Use the developer email address shown on either app&apos;s Google Play listing.</>
          )}{" "}
          See also the <Link href="/privacy/">privacy policy</Link>.
        </p>
      </Prose>
    </>
  );
}
