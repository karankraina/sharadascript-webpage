"use client";

import { useState } from "react";
import {
  BY_CP,
  BY_SLUG,
  VIRAMA,
  commonVowels,
  conjunct,
  consonants,
  display,
  syllable,
  syllableIast,
  type Letter,
} from "@/lib/sharada";

const viramaLetter = BY_CP.get(VIRAMA)!;

function Picker({
  items,
  selected,
  onSelect,
  label,
  render,
}: {
  items: Letter[];
  selected: Letter;
  onSelect: (l: Letter) => void;
  label: string;
  render: (l: Letter) => string;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium uppercase tracking-wide text-muted">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {items.map((l) => {
          const active = l.cp === selected.cp;
          return (
            <button
              key={l.cp}
              type="button"
              aria-pressed={active}
              aria-label={l.iast || l.name}
              onClick={() => onSelect(l)}
              className={`sharada min-h-11 min-w-12 rounded-lg border px-2 py-1 text-2xl transition ${
                active ? "border-accent bg-accent-soft text-accent" : "border-border bg-card hover:border-accent"
              }`}
            >
              {render(l)}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function Equation({ parts, result, reading }: { parts: string[]; result: string; reading: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:justify-center sm:gap-6">
      <div className="sharada flex items-center gap-3 text-4xl text-muted">
        {parts.map((p, i) => (
          <span key={i} className="flex items-center gap-3">
            {i > 0 && <span className="font-sans text-2xl">+</span>}
            <span className="text-foreground">{p}</span>
          </span>
        ))}
        <span className="font-sans text-2xl">=</span>
      </div>
      <div className="text-center">
        <div className="sharada text-7xl text-accent" lang="sa-Shrd">
          {result}
        </div>
        <div className="text-xl font-medium">{reading}</div>
      </div>
    </div>
  );
}

export function SyllableBuilder() {
  const [consonant, setConsonant] = useState(BY_SLUG.get("ka")!);
  const [vowel, setVowel] = useState(BY_SLUG.get("ii")!);
  const sign = vowel.signCp ? BY_CP.get(vowel.signCp) : undefined;

  return (
    <div className="space-y-6">
      <Picker label="1. Pick a consonant" items={consonants} selected={consonant} onSelect={setConsonant} render={(l) => l.char} />
      <Picker label="2. Pick a vowel" items={commonVowels} selected={vowel} onSelect={setVowel} render={(l) => l.char} />
      <Equation
        parts={sign ? [consonant.char, display(sign)] : [consonant.char, vowel.char]}
        result={syllable(consonant, vowel)}
        reading={syllableIast(consonant, vowel)}
      />
      <p className="text-sm text-muted">
        {sign ? (
          <>
            After a consonant, the vowel <span className="sharada text-lg text-foreground">{vowel.char}</span> ({vowel.iast}) is
            written as the sign <span className="sharada text-lg text-foreground">{display(sign)}</span>.
          </>
        ) : (
          <>The vowel “a” is already part of every consonant, so no sign is needed.</>
        )}
      </p>

      <div>
        <h3 className="mb-2 text-sm font-medium uppercase tracking-wide text-muted">
          All forms of <span className="sharada text-lg normal-case text-foreground">{consonant.char}</span>
        </h3>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-11">
          {commonVowels.map((v) => (
            <button
              key={v.cp}
              type="button"
              onClick={() => setVowel(v)}
              className={`rounded-lg border p-2 text-center ${v.cp === vowel.cp ? "border-accent bg-accent-soft" : "border-border bg-card hover:border-accent"}`}
            >
              <div className="sharada text-3xl">{syllable(consonant, v)}</div>
              <div className="text-sm text-muted">{syllableIast(consonant, v)}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const COMMON_CONJUNCTS: [string, string][] = [
  ["ka", "ssa"],
  ["ta", "ra"],
  ["ja", "nya"],
  ["sha", "ra"],
  ["da", "ya"],
  ["sa", "ta"],
  ["pa", "ra"],
  ["na", "ta"],
];

export function ConjunctBuilder() {
  const [first, setFirst] = useState(BY_SLUG.get("ka")!);
  const [second, setSecond] = useState(BY_SLUG.get("ssa")!);

  return (
    <div className="space-y-6">
      <Picker label="First consonant" items={consonants} selected={first} onSelect={setFirst} render={(l) => l.char} />
      <Picker label="Second consonant" items={consonants} selected={second} onSelect={setSecond} render={(l) => l.char} />
      <Equation
        parts={[first.char, display(viramaLetter), second.char]}
        result={conjunct(first, second)}
        reading={first.iast.slice(0, -1) + second.iast}
      />
      <div>
        <h3 className="mb-2 text-sm font-medium uppercase tracking-wide text-muted">Common conjuncts</h3>
        <div className="flex flex-wrap gap-2">
          {COMMON_CONJUNCTS.map(([a, b]) => {
            const c1 = BY_SLUG.get(a)!;
            const c2 = BY_SLUG.get(b)!;
            return (
              <button
                key={a + b}
                type="button"
                onClick={() => {
                  setFirst(c1);
                  setSecond(c2);
                }}
                className="rounded-lg border border-border bg-card px-3 py-1.5 text-center hover:border-accent"
              >
                <span className="sharada text-2xl">{conjunct(c1, c2)}</span>
                <span className="ml-2 text-sm text-muted">{c1.iast.slice(0, -1) + c2.iast}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
