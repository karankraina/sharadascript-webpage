import { pageMeta } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { ConjunctBuilder, SyllableBuilder } from "@/components/SyllableBuilder";
import { commonVowels, consonants, syllable, syllableIast } from "@/lib/sharada";

export const metadata = pageMeta({
  title: "Syllables & conjuncts",
  description: "Build Sharada syllables from consonants and vowel signs, and see how consonants join into conjuncts. Interactive charts for the Śāradā script.",
  path: "/syllables/",
  og: "syllables",
});

export default function SyllablesPage() {
  return (
    <div className="space-y-14">
      <PageHeader title="Syllables & conjuncts" native="𑆑𑆴 𑆑𑇀𑆰">
        Sharada is an <em>abugida</em>: every consonant already includes the vowel “a”. To write any
        other vowel after it, you attach a vowel sign. To drop the vowel and join two consonants,
        you use the <em>virama</em>.
      </PageHeader>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Consonant + vowel</h2>
        <SyllableBuilder />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Joining consonants</h2>
        <p className="max-w-3xl text-muted">
          A virama (<span className="sharada text-lg text-foreground">◌𑇀</span>) removes a consonant&apos;s “a”. Put it
          between two consonants and they join into a conjunct, such as k + ṣa = kṣa.
        </p>
        <ConjunctBuilder />
      </section>

      <section className="space-y-4">
        <details className="group rounded-2xl border border-border bg-card p-4">
          <summary className="cursor-pointer text-xl font-semibold">
            Full syllable chart (<em>bārahkhaḍī</em>)
          </summary>
          <div className="mt-4 overflow-x-auto">
            <table className="border-collapse text-center">
              <tbody>
                {consonants.map((c) => (
                  <tr key={c.cp} className="border-b border-border last:border-0">
                    {commonVowels.map((v) => (
                      <td key={v.cp} className="px-2 py-1" title={syllableIast(c, v)}>
                        <span className="sharada text-2xl">{syllable(c, v)}</span>
                        <div className="text-xs text-muted">{syllableIast(c, v)}</div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </section>
    </div>
  );
}
