import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PlayButton } from "@/components/PlayButton";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Resources",
  description:
    "Sharada keyboard for Android, a free beginner’s guide PDF, the Satisar Sharada font, and further reading on the Śāradā script.",
  path: "/resources/",
  og: "resources",
});

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-2 rounded-2xl border border-border bg-card p-6">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="space-y-2 text-muted">{children}</div>
    </section>
  );
}

const button =
  "inline-block rounded-lg bg-accent px-4 py-2 font-medium text-white hover:opacity-90 dark:text-black";

export default function ResourcesPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Resources" native="𑆱𑆳𑆣𑆤">
        Tools for writing Sharada, and how this site works.
      </PageHeader>

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "MobileApplication",
            name: "Learn Sharada",
            operatingSystem: "Android 8.0 or later",
            applicationCategory: "EducationalApplication",
            description:
              "Learn the Sharada script of Kashmir on your phone, even offline: lessons, letters, tracing practice and your name in Sharada.",
            url: SITE.appUrl,
            downloadUrl: SITE.appUrl,
            author: { "@type": "Person", name: SITE.guideAuthor },
            offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
          },
          {
            "@context": "https://schema.org",
            "@type": "MobileApplication",
            name: "Sharada Keyboard",
            operatingSystem: "Android 8.0 or later",
            applicationCategory: "UtilitiesApplication",
            description:
              "A free Android keyboard for the Sharada script of Kashmir, drawn in the Satisar Sharada font. No internet access, no permissions.",
            url: SITE.keyboardUrl,
            downloadUrl: SITE.keyboardUrl,
            author: { "@type": "Person", name: SITE.guideAuthor },
            offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
          },
        ]}
      />
      <div className="grid gap-6 md:grid-cols-2">
        <section className="hide-in-app space-y-3 rounded-2xl border-2 border-accent bg-accent-soft p-6 md:col-span-2">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, a small icon */}
            <img
              src="/icons/icon-192.png"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl shadow"
            />
            <div>
              <h2 className="text-xl font-semibold">
                Learn Sharada app for Android
              </h2>
              <p className="text-sm text-muted">New · free · works offline</p>
            </div>
          </div>
          <p>
            This whole website as an app: every lesson, letter and tool is built
            in, so you can learn and practise without internet. Downloads save
            to your phone, and the image maker can share straight to WhatsApp or
            any other app.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <PlayButton href={SITE.appUrl} />
            <span className="text-sm">
              Free · Android 8 or newer · about 7 MB
            </span>
          </div>
        </section>

        <Card title="Sharada Keyboard for Android">
          <p>
            Type Sharada in any app. The vowel row switches to vowel signs
            automatically after a consonant, and keys are drawn in the Satisar
            font so every letter looks right.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <PlayButton />
            <span className="text-sm">
              Free · Android 8 or newer · automatic updates
            </span>
          </div>
          <p className="text-sm">
            After installing, open <strong>Sharada Keyboard</strong> and tap{" "}
            <strong>Enable</strong>, then <strong>Select</strong>. Switch
            keyboards any time with the keyboard icon at the bottom of the
            screen.
          </p>
        </Card>

        <Card title="Beginner's guide (PDF)">
          <p>
            The hand-made guide by{" "}
            <strong className="text-foreground">{SITE.guideAuthor}</strong> that
            the{" "}
            <Link className="underline hover:text-foreground" href="/lessons/">
              lessons
            </Link>{" "}
            follow: picture cards for every letter, vowel signs, special forms,
            conjuncts, numerals and a reading exercise. Good for printing.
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
            Sir George Grierson&apos;s classic article in the{" "}
            <em>Journal of the Royal Asiatic Society</em>, describing Sharada as
            it was still taught in Kashmir, with the traditional letter names
            used on this site.
          </p>
          <a
            className={button}
            href={SITE.griersonUrl}
            rel="noopener noreferrer"
          >
            Read on JSTOR
          </a>
        </Card>

        <Card title="Satisar Sharada font">
          <p>
            The font used throughout this site, by Vinodh Rajan &amp; Sunil
            Mahnoori (© 2021 Core Sharda Team Foundation). Free under the SIL
            Open Font License 1.1.
          </p>
          <div className="flex flex-wrap gap-2">
            <a className={button} href="/downloads/SatisarSharada.ttf" download>
              Download font (.ttf)
            </a>
            <a
              className="inline-block rounded-lg border border-border px-4 py-2 font-medium text-foreground hover:bg-accent-soft"
              href="/downloads/SatisarSharada-OFL.txt"
            >
              Licence
            </a>
          </div>
        </Card>

        <Card title="Credits">
          <ul className="list-inside list-disc space-y-1">
            <li>
              Lessons, picture words and lesson order follow the hand-made
              Sharada beginner&apos;s guide by{" "}
              <strong className="text-foreground">{SITE.guideAuthor}</strong> (
              <a
                href={SITE.twitterUrl}
                target="_blank"
                rel="noopener me"
                className="underline hover:text-foreground"
              >
                {SITE.twitterHandle}
              </a>
              ), who also made this site and the keyboard.
            </li>
            <li>
              Traditional Kashmiri letter names and teaching notes: G. A.
              Grierson, &ldquo;On the Śāradā Alphabet&rdquo;,{" "}
              <em>Journal of the Royal Asiatic Society</em>, 1916.
            </li>
            <li>Satisar Sharada font by Vinodh Rajan &amp; Sunil Mahnoori.</li>
          </ul>
        </Card>

        <Card title="Privacy">
          <p>
            <strong className="text-foreground">
              This site collects nothing personal.
            </strong>{" "}
            There are no accounts, cookies or ads; page visits are counted
            anonymously with Vercel Web Analytics. Quizzes, the transliterator
            and the image maker run entirely in your browser, and nothing you
            type is stored or sent, not even your quiz score. The keyboard app
            has no internet access. Read the full{" "}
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
              <a
                className="underline hover:text-foreground"
                href="https://www.aksharamukha.com/"
                rel="noopener noreferrer"
              >
                Aksharamukha
              </a>
              : transliterate between Sharada and dozens of other scripts.
            </li>
            <li>
              <a
                className="underline hover:text-foreground"
                href="https://www.shardalipi.com/"
                rel="noopener noreferrer"
              >
                shardalipi.com
              </a>
              : the Core Sharda Team.
            </li>
            <li>
              <a
                className="underline hover:text-foreground"
                href="https://www.unicode.org/charts/PDF/U11180.pdf"
                rel="noopener noreferrer"
              >
                Unicode Sharada chart (PDF)
              </a>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
