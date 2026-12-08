import { breadcrumbs, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "History of Sharada: Kashmir and the Kashmiri Pandits",
  description:
    "How Sharada became the script of Kashmir, how Kashmiri Pandits kept it alive, how the 1990 Kashmiri Pandit exodus scattered its last readers, and its revival today.",
  keywords: ["history of Sharada script", "Kashmiri Pandit exodus", "exodus of Kashmiri Pandits 1990", "19 January 1990", "Kashmiri Pandit history", "Sharada Peeth", "Bakhshali manuscript"],
  path: "/history/",
  og: "history",
});

const timeline = [
  {
    when: "c. 8th century CE",
    title: "Emerges from Brahmi",
    text: "Sharada develops from the late Brahmi scripts of northern India (often called Siddhamatrika) in the region around Kashmir.",
  },
  {
    when: "c. 9th–13th centuries",
    title: "The script of a scholarly centre",
    text: "Kashmir becomes one of the great centres of Sanskrit learning: poetics, philosophy, Shaiva and Buddhist thought, medicine and astronomy. Much of it was written in Sharada, on birch bark and later paper, and in inscriptions across Kashmir, the north-west and the western Himalaya.",
  },
  {
    when: "Over the centuries",
    title: "A family of scripts",
    text: "Sharada's closest relatives are Takri, used in the hills of present-day Himachal Pradesh and Jammu, and the Landa scripts of Punjab and Sindh. Through Landa the family reaches Gurmukhi. Like Devanagari, Sharada puts the letters in the Sanskrit order, ending with sa and ha.",
  },
  {
    when: "From the 14th century",
    title: "Gradual decline",
    text: "With political change in Kashmir, Persian in the Perso-Arabic script became the language of administration. Sharada narrowed to religious and ritual use, kept alive mainly among Kashmiri Pandit families.",
  },
  {
    when: "1916",
    title: "Still taught in Kashmir",
    text: "The linguist George Grierson described Sharada as it was then taught in Kashmiri schools. Every letter had a traditional Kashmiri name (ka was “kōv ka”), and pupils spelled syllables aloud by chaining names. Documents opened with the formula oṃ svasti ekaṃ siddham, with ekaṃ written as a single sign.",
  },
  {
    when: "20th century",
    title: "Near disappearance",
    text: "Devanagari and the Perso-Arabic script took over for Sanskrit and Kashmiri. By the late 20th century only a small number of priests and scholars could still read Sharada, mostly for horoscopes and ritual texts.",
  },
  {
    when: "1990",
    title: "The Kashmiri Pandit exodus",
    text: "In early 1990, amid an armed insurgency and targeted killings and threats, the great majority of Kashmiri Pandits fled the Kashmir Valley. The community observes 19 January as the day of the exodus. Families resettled in Jammu, Delhi and across India and the world, and few have been able to return. The last places where Sharada was still read (family priests, temples, household horoscopes and prayer books) were scattered, and many manuscripts were left behind or lost.",
  },
  {
    when: "2012",
    title: "Encoded in Unicode",
    text: "Sharada was added to Unicode 6.1 (block U+11180–U+111DF), so it can be typed, searched and shared digitally. Fonts, keyboards and learning resources like this one followed.",
  },
  {
    when: "Today",
    title: "Revival in the diaspora",
    text: "Kashmiri Pandits around the world, many of them born after the exodus, are learning Sharada again through community classes, books, fonts and online resources, as a way to stay connected to the culture of Kashmir.",
  },
];

const faq = [
  {
    q: "What is the Sharada script?",
    a: "Sharada (शारदा, śāradā) is a Brahmi-derived script that was the main script of Kashmir for about a thousand years, used for Sanskrit and Kashmiri. It is named after the goddess Sharada, a form of Saraswati.",
  },
  {
    q: "Is it spelled Sharada or Sharda?",
    a: "Both refer to the same script. “Sharada” follows the Sanskrit name (śāradā); “Sharda” follows the everyday Kashmiri and Hindi pronunciation.",
  },
  {
    q: "Who uses the Sharada script?",
    a: "Kashmiri Pandits, the Hindu community of Kashmir, preserved Sharada for religious and ritual use, especially horoscopes and prayer books, long after it fell out of general use. Today it is used by scholars, priests and a growing number of learners in the Kashmiri Pandit community.",
  },
  {
    q: "How did the Kashmiri Pandit exodus affect Sharada?",
    a: "The 1990 exodus forced most Kashmiri Pandits out of the Kashmir Valley. The family priests, temples and households that still used Sharada were scattered, so the script came close to disappearing. Revival efforts since then, helped by Unicode and digital tools, have made it learnable again from anywhere.",
  },
  {
    q: "Is Sharada hard to learn if I know Devanagari?",
    a: "No. Sharada works the same way as Devanagari, with the same letter order, vowel signs and conjuncts, so readers of Hindi or Sanskrit mostly need to learn new shapes. The nine short lessons on this site cover everything you need to start reading.",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function HistoryPage() {
  return (
    <article className="space-y-12">
      <JsonLd data={[breadcrumbs([["History", "/history/"]]), faqLd]} />
      <PageHeader title="History" native="𑆅𑆠𑆴𑆲𑆳𑆱">
        Sharada (<span className="sharada text-foreground">𑆯𑆳𑆫𑆢𑆳</span>, śāradā) is named after the goddess
        Sharada, a form of Saraswati, goddess of learning. It was the main script of Kashmir for
        roughly a thousand years.
      </PageHeader>

      <ol className="relative space-y-8 border-l-2 border-border pl-6">
        {timeline.map((t) => (
          <li key={t.title} className="relative">
            <span className="absolute -left-[33px] top-1.5 h-4 w-4 rounded-full border-2 border-accent bg-background" />
            <p className="text-sm font-medium uppercase tracking-wide text-accent">{t.when}</p>
            <h2 className="text-xl font-semibold">{t.title}</h2>
            <p className="mt-1 max-w-3xl text-muted">{t.text}</p>
          </li>
        ))}
      </ol>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">The Bakhshali manuscript</h2>
          <p className="mt-2 text-muted">
            A mathematical text on birch bark found in 1881 near Peshawar and kept at Oxford&apos;s
            Bodleian Library. It is written in an early form of Sharada and is famous for its use of a
            dot as a zero. Its date is still debated.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold">Sharada Peeth</h2>
          <p className="mt-2 text-muted">
            A ruined temple and ancient seat of learning in the Neelum valley, dedicated to the goddess
            Sharada. Kashmir itself was called <em>Śāradā-deśa</em> or <em>Śāradā-kṣetra</em>, “the land of Sharada”.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Sharada and the Kashmiri Pandits</h2>
        <p className="max-w-3xl text-muted">
          For the Kashmiri Pandit community, Sharada is more than an old alphabet. It is the script of
          their family horoscopes, wedding and ritual texts, and the manuscripts of Kashmir Shaivism and
          Sanskrit learning that their ancestors wrote. After the 1990 exodus, many families carried
          these papers with them while losing the knowledge to read them. Learning Sharada lets a new
          generation read what their grandparents wrote.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Frequently asked questions</h2>
        <div className="space-y-2">
          {faq.map((f) => (
            <details key={f.q} className="rounded-xl border border-border bg-card p-4">
              <summary className="cursor-pointer font-medium">{f.q}</summary>
              <p className="mt-2 max-w-3xl text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="text-xl font-semibold">Further reading</h2>
        <ul className="mt-3 list-inside list-disc space-y-1 text-muted">
          <li>
            G. A. Grierson,{" "}
            <a className="underline hover:text-foreground" href={SITE.griersonUrl} rel="noopener noreferrer">
              &ldquo;On the Śāradā Alphabet&rdquo;
            </a>
            , <em>Journal of the Royal Asiatic Society</em>,
            October 1916, pp. 677–708. The classic description of the script as it was still taught,
            with the traditional letter names used throughout this site.
          </li>
          <li>
            <a className="underline hover:text-foreground" href="https://www.unicode.org/charts/PDF/U11180.pdf" rel="noopener noreferrer">
              Unicode code chart: Sharada (U+11180–U+111DF)
            </a>
          </li>
          <li>
            <a className="underline hover:text-foreground" href="https://www.shardalipi.com/" rel="noopener noreferrer">
              shardalipi.com: Core Sharda Team
            </a>
          </li>
          <li>
            <a className="underline hover:text-foreground" href="https://en.wikipedia.org/wiki/Sharada_script" rel="noopener noreferrer">
              Wikipedia: Sharada script
            </a>
          </li>
          <li>
            <a className="underline hover:text-foreground" href="https://en.wikipedia.org/wiki/Exodus_of_Kashmiri_Hindus" rel="noopener noreferrer">
              Wikipedia: Exodus of Kashmiri Hindus (1990)
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
}
