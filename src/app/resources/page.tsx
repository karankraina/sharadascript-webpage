import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Resources",
  description: "Sharada keyboard for Android, a free beginner’s guide PDF, the Satisar Sharada font, and further reading on the Śāradā script.",
  path: "/resources/",
  og: "resources",
});

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2 rounded-2xl border border-border bg-card p-6">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="space-y-2 text-muted">{children}</div>
    </section>
  );
}

const button = "inline-block rounded-lg bg-accent px-4 py-2 font-medium text-white hover:opacity-90 dark:text-black";

export default function ResourcesPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Resources" native="𑆱𑆳𑆣𑆤">
        Tools for writing Sharada, and how this site works.
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Sharada Keyboard for Android">
          <p>
            Type Sharada in any app. The vowel row switches to vowel signs automatically after a
            consonant, and keys are drawn in the Satisar font so every letter looks right.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a className={button} href={SITE.apkUrl} download>
              Download APK
            </a>
            <span className="text-sm">
              Version {SITE.apkVersion} · {SITE.apkSize} · Android 8 or newer
            </span>
          </div>
          {SITE.keyboardUrl ? (
            <a className="inline-block font-medium text-accent underline" href={SITE.keyboardUrl} rel="noopener noreferrer">
              Get it on Google Play
            </a>
          ) : (
            <p className="font-medium text-foreground">Coming soon to Google Play.</p>
          )}
          <details className="rounded-lg border border-border px-4 py-2">
            <summary className="cursor-pointer py-1 font-medium text-foreground">How to install the APK</summary>
            <ol className="mt-2 list-inside list-decimal space-y-1 pb-1 text-sm">
              <li>Open the downloaded file on your phone. If asked, allow your browser to install apps.</li>
              <li>Open <strong>Sharada Keyboard</strong> and tap <strong>Enable</strong>, then <strong>Select</strong>.</li>
              <li>Switch keyboards any time with the keyboard icon at the bottom of the screen.</li>
              <li>When the Play Store version arrives, uninstall this one first, then install from Play to get automatic updates.</li>
            </ol>
          </details>
        </Card>

        <Card title="Beginner's guide (PDF)">
          <p>
            The hand-made guide by <strong className="text-foreground">{SITE.guideAuthor}</strong> that the{" "}
            <Link className="underline hover:text-foreground" href="/lessons/">
              lessons
            </Link>{" "}
            follow: picture cards for every letter, vowel signs, special forms, conjuncts, numerals and a
            reading exercise. Good for printing.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a className={button} href={SITE.guidePdf} download>
              Download guide
            </a>
            <span className="text-sm">PDF · 29 pages · {SITE.guideSize}</span>
          </div>
        </Card>

        <Card title="On the Śāradā Alphabet (1916)">
          <p>
            Sir George Grierson&apos;s classic article in the <em>Journal of the Royal Asiatic Society</em>,
            describing Sharada as it was still taught in Kashmir, with the traditional letter names used
            on this site.
          </p>
          <a className={button} href={SITE.griersonUrl} rel="noopener noreferrer">
            Read on JSTOR
          </a>
        </Card>

        <Card title="Satisar Sharada font">
          <p>
            The font used throughout this site, by Vinodh Rajan &amp; Sunil Mahnoori (© 2021 Core
            Sharda Team Foundation). Free under the SIL Open Font License 1.1.
          </p>
          <div className="flex flex-wrap gap-2">
            <a className={button} href="/downloads/SatisarSharada.ttf" download>
              Download font (.ttf)
            </a>
            <a className="inline-block rounded-lg border border-border px-4 py-2 font-medium text-foreground hover:bg-accent-soft" href="/downloads/SatisarSharada-OFL.txt">
              Licence
            </a>
          </div>
        </Card>

        <Card title="Credits">
          <ul className="list-inside list-disc space-y-1">
            <li>
              Lessons, picture words and lesson order follow the hand-made Sharada beginner&apos;s guide by{" "}
              <strong className="text-foreground">{SITE.guideAuthor}</strong>.
            </li>
            <li>
              Traditional Kashmiri letter names and teaching notes: G. A. Grierson, &ldquo;On the Śāradā
              Alphabet&rdquo;, <em>Journal of the Royal Asiatic Society</em>, 1916.
            </li>
            <li>Satisar Sharada font by Vinodh Rajan &amp; Sunil Mahnoori.</li>
          </ul>
        </Card>

        <Card title="Privacy">
          <p>
            <strong className="text-foreground">This site collects nothing.</strong> There are no
            accounts, cookies, analytics, ads or third-party scripts. Pages are plain files; quizzes
            and the transliterator run entirely in your browser, and nothing is stored, not even your
            quiz score. The keyboard app has no internet access. Read the full{" "}
            <Link className="underline hover:text-foreground" href="/privacy/">
              privacy policy
            </Link>{" "}
            and{" "}
            <Link className="underline hover:text-foreground" href="/terms/">
              terms of use
            </Link>
            .
          </p>
        </Card>

        <Card title="Other tools">
          <ul className="list-inside list-disc space-y-1">
            <li>
              <a className="underline hover:text-foreground" href="https://www.aksharamukha.com/" rel="noopener noreferrer">
                Aksharamukha
              </a>
              : transliterate between Sharada and dozens of other scripts.
            </li>
            <li>
              <a className="underline hover:text-foreground" href="https://www.shardalipi.com/" rel="noopener noreferrer">
                shardalipi.com
              </a>
              : the Core Sharda Team.
            </li>
            <li>
              <a className="underline hover:text-foreground" href="https://www.unicode.org/charts/PDF/U11180.pdf" rel="noopener noreferrer">
                Unicode Sharada chart (PDF)
              </a>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
