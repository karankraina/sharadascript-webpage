"use client";

import { useState } from "react";
import { BY_SLUG, commonVowels, consonants, digits, syllable, syllableIast, vowels, type Letter } from "@/lib/sharada";
import { sharadaToDevanagari } from "@/lib/transliterate";

/** One thing to learn, in all three scripts. */
export interface QuizItem {
  sharada: string;
  iast: string;
  deva: string;
}

export type QuizMode = "read" | "write" | "deva";

const fromLetter = (l: Letter): QuizItem => ({ sharada: l.char, iast: l.iast, deva: l.deva });

type PoolId = "vowels" | "consonants" | "syllables" | "numerals" | "lookalikes" | "all";

const POOLS: Record<PoolId, { label: string; items: () => QuizItem[] }> = {
  vowels: { label: "Vowels", items: () => vowels.map(fromLetter) },
  consonants: { label: "Consonants", items: () => consonants.map(fromLetter) },
  syllables: {
    label: "Syllables",
    items: () =>
      consonants.flatMap((c) =>
        commonVowels.slice(1).map((v) => ({
          sharada: syllable(c, v),
          iast: syllableIast(c, v),
          deva: sharadaToDevanagari(syllable(c, v)),
        })),
      ),
  },
  numerals: { label: "Numerals", items: () => digits.map(fromLetter) },
  lookalikes: {
    label: "Look-alikes",
    // Letters learners commonly mix up (Grierson 1916 and the beginner's guide).
    items: () =>
      ["ma", "sa", "ttha", "digit-1", "digit-0", "pa", "ssa", "ta", "u", "tta", "nga", "dha", "ka", "cha"].map((s) =>
        fromLetter(BY_SLUG.get(s)!),
      ),
  },
  all: {
    label: "Everything",
    items: () => [...POOLS.vowels.items(), ...POOLS.consonants.items(), ...POOLS.numerals.items()],
  },
};

const MODES: Record<QuizMode, { label: string; prompt: (i: QuizItem) => string; answer: (i: QuizItem) => string; promptSharada: boolean; question: string }> = {
  read: { label: "Read Sharada", prompt: (i) => i.sharada, answer: (i) => i.iast, promptSharada: true, question: "How is this read?" },
  write: { label: "Find the letter", prompt: (i) => i.iast, answer: (i) => i.sharada, promptSharada: false, question: "Which one is this?" },
  deva: { label: "From Devanagari", prompt: (i) => i.deva, answer: (i) => i.sharada, promptSharada: false, question: "Which Sharada matches?" },
};

interface Question {
  item: QuizItem;
  options: QuizItem[];
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makeQuestion(items: QuizItem[], mode: QuizMode, previous?: QuizItem): Question {
  const answerOf = MODES[mode].answer;
  const candidates = items.length > 1 ? items.filter((i) => i !== previous) : items;
  const item = candidates[Math.floor(Math.random() * candidates.length)];
  const distractors = shuffle(items.filter((i) => answerOf(i) !== answerOf(item))).slice(0, 3);
  return { item, options: shuffle([item, ...distractors]) };
}

/** Runs questions over a fixed set of items. All state lives in memory only. */
export function QuizSession({ items, mode, onExit }: { items: QuizItem[]; mode: QuizMode; onExit?: () => void }) {
  const [question, setQuestion] = useState<Question>(() => makeQuestion(items, mode));
  const [picked, setPicked] = useState<QuizItem | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0, streak: 0 });

  const m = MODES[mode];
  const correct = m.answer(question.item);
  const answerIsSharada = !m.promptSharada;

  const choose = (option: QuizItem) => {
    if (picked) return;
    setPicked(option);
    const ok = m.answer(option) === correct;
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1, streak: ok ? s.streak + 1 : 0 }));
  };

  const next = () => {
    setQuestion(makeQuestion(items, mode, question.item));
    setPicked(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <span>{m.label}</span>
        <span>
          Score <strong className="text-foreground">{score.right}</strong> / {score.total}
          {score.streak >= 3 && <span className="ml-2 text-accent">🔥 {score.streak} in a row</span>}
        </span>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 text-center sm:p-8">
        <p className="text-sm uppercase tracking-wide text-muted">{m.question}</p>
        <p className={`mt-2 ${m.promptSharada ? "sharada text-7xl sm:text-8xl" : "text-5xl font-semibold sm:text-6xl"}`}>{m.prompt(question.item)}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {question.options.map((o, i) => {
          const value = m.answer(o);
          const isCorrect = value === correct;
          const state = !picked ? "idle" : isCorrect ? "correct" : o === picked ? "wrong" : "idle";
          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(o)}
              disabled={!!picked}
              className={`rounded-xl border-2 px-4 py-4 transition ${answerIsSharada ? "sharada text-4xl sm:text-5xl" : "text-xl font-medium sm:text-2xl"} ${
                state === "correct"
                  ? "border-green-600 bg-green-600/10"
                  : state === "wrong"
                    ? "border-red-600 bg-red-600/10"
                    : "border-border bg-card hover:border-accent"
              }`}
            >
              {value}
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-accent-soft p-4">
          <p>
            {m.answer(picked) === correct ? "Correct! " : "Not quite. "}
            <span className="sharada text-2xl">{question.item.sharada}</span> is <strong>{question.item.iast}</strong>
            {question.item.deva && <> ({question.item.deva})</>}.
          </p>
          <button type="button" onClick={next} autoFocus className="rounded-lg bg-accent px-5 py-2 font-medium text-white dark:text-black">
            Next →
          </button>
        </div>
      )}

      {onExit && (
        <button type="button" onClick={onExit} className="text-sm text-muted underline hover:text-foreground">
          Change settings
        </button>
      )}
    </div>
  );
}

function Choice<T extends string>({ value, options, onChange, label }: { value: T; options: Record<T, { label: string }>; onChange: (v: T) => void; label: string }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium uppercase tracking-wide text-muted">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(options) as T[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={value === k}
            onClick={() => onChange(k)}
            className={`rounded-full border px-4 py-1.5 ${value === k ? "border-accent bg-accent-soft text-accent" : "border-border bg-card hover:border-accent"}`}
          >
            {options[k].label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Full practice page: choose what to practise, then run a session. */
export function Quiz() {
  const [pool, setPool] = useState<PoolId>("vowels");
  const [mode, setMode] = useState<QuizMode>("read");
  const [session, setSession] = useState<{ items: QuizItem[]; key: number } | null>(null);

  if (!session) {
    return (
      <div className="space-y-6 rounded-2xl border border-border bg-card p-6">
        <Choice label="What to practise" value={pool} options={POOLS} onChange={setPool} />
        <Choice label="Question type" value={mode} options={MODES} onChange={setMode} />
        <button
          type="button"
          onClick={() => setSession({ items: POOLS[pool].items(), key: Date.now() })}
          className="rounded-lg bg-accent px-6 py-2.5 font-medium text-white hover:opacity-90 dark:text-black"
        >
          Start
        </button>
      </div>
    );
  }
  return <QuizSession key={session.key} items={session.items} mode={mode} onExit={() => setSession(null)} />;
}

/** Compact quiz embedded at the end of a lesson; starts on demand. */
export function LessonQuiz({ items, mode = "read" }: { items: QuizItem[]; mode?: QuizMode }) {
  const [started, setStarted] = useState(false);
  if (!started) {
    return (
      <button
        type="button"
        onClick={() => setStarted(true)}
        className="rounded-lg bg-accent px-6 py-2.5 font-medium text-white hover:opacity-90 dark:text-black"
      >
        Check yourself
      </button>
    );
  }
  return <QuizSession items={items} mode={mode} />;
}
