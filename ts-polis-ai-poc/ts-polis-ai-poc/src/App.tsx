import React, { useState } from "react";

// TS POLIS AI POC – Adaptive Intake Web App
// Only asks for missing facts instead of fixed sequential questions.
// Personas removed. Summarizes case and displays required sections.

type Who = { accused: string; victims: string; witnesses: string }
type Answers = {
  who: Who;
  where: string;
  why: string;
  when: string;
  what: string;
  how: string;
  injuries: string;
  severity: string;
  financial: string;
  [key: string]: any;
}

export default function App() {
  const [answers, setAnswers] = useState<Answers>({
    who: { accused: "", victims: "", witnesses: "" },
    where: "",
    why: "",
    when: "",
    what: "",
    how: "",
    injuries: "",
    severity: "",
    financial: ""
  });
  const [currentKey, setCurrentKey] = useState<string | null>("when");
  const [done, setDone] = useState(false);

  const questions: Record<string, string> = {
    when: "When did the incident happen? (date & approx time)",
    where: "Where did the incident occur? (location, area, city)",
    why: "What caused the altercation? (loan dispute, provocation, etc.)",
    who: "Who is involved? (accused, victim, witnesses)",
    what: "What exactly happened? (describe the sequence of events)",
    how: "How did it occur? (weapon used, prior events, threats)",
    injuries: "What type of injuries were sustained? (cuts, fractures, stitches)",
    severity: "How serious are the injuries? (minor, moderate, severe, critical)",
    financial: "Any financial loss or damages? (property, wages, medical bills)"
  };

  function isMissing(key: string, a: Answers) {
    if (key === "who") {
      const w = a.who;
      return !(w.accused || w.victims || w.witnesses);
    }
    return !a[key];
  }

  const missing = Object.keys(questions).filter((key) => isMissing(key, answers));

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    if (!currentKey) return;
    if (currentKey === "who") {
      setAnswers((prev) => ({
        ...prev,
        who: { ...prev.who, [e.target.name]: e.target.value }
      }));
    } else {
      setAnswers((prev) => ({ ...prev, [currentKey]: e.target.value }));
    }
  }

  function handleNext() {
    const stillMissing = Object.keys(questions).filter((key) => isMissing(key, answers));
    if (stillMissing.length > 0) {
      setCurrentKey(stillMissing[0]);
    } else {
      setDone(true);
      setCurrentKey(null);
    }
  }

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <div className="max-w-2xl mx-auto p-6">
        <header className="flex items-center justify-between">
          <h1 className="text-xl font-bold">TS POLIS AI POC</h1>
          <div className="text-xs opacity-70">Adaptive Intake Demo</div>
        </header>

        {!done && currentKey && (
          <div className="mt-8 bg-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-semibold">Missing Information</h2>
            <p className="mt-2 text-sm text-slate-700">{questions[currentKey]}</p>
            {currentKey === "who" ? (
              <div className="grid gap-2 mt-4">
                <input name="accused" value={answers.who.accused} onChange={handleChange} placeholder="Accused" className="p-2 rounded border" />
                <input name="victims" value={answers.who.victims} onChange={handleChange} placeholder="Victims" className="p-2 rounded border" />
                <input name="witnesses" value={answers.who.witnesses} onChange={handleChange} placeholder="Witnesses" className="p-2 rounded border" />
              </div>
            ) : (
              <textarea value={(answers as any)[currentKey]} onChange={handleChange} className="mt-4 w-full h-24 p-3 rounded border" />
            )}
            <button onClick={handleNext} className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white">Next</button>
          </div>
        )}

        {done && <Results answers={answers} />}
      </div>
    </div>
  );
}

function Results({ answers }: { answers: Answers }) {
  const weaponUsed = /knife|blade|gun|acid|poison/.test(answers.how.toLowerCase());
  const grievous = /fracture|disfigure|15 ?days|life/.test(answers.injuries.toLowerCase());
  const stitches = /stitch/.test(answers.injuries.toLowerCase());

  const sections: string[] = [];
  if (weaponUsed && grievous) sections.push("118(2) – Grievous hurt by weapon");
  else if (weaponUsed) sections.push("118(1) – Hurt by weapon");
  if (grievous) sections.push("117 – Voluntarily causing grievous hurt");
  if (stitches || answers.injuries) sections.push("115 – Voluntarily causing hurt");
  sections.push("114 – Hurt");

  return (
    <div className="mt-8 bg-white p-6 rounded-2xl shadow space-y-4">
      <h2 className="text-lg font-semibold">Case Summary</h2>
      <div className="text-sm leading-6 text-slate-800">
        On {answers.when || "[date not provided]"}, at {answers.where || "[location not provided]"}, an incident occurred involving {answers.who.accused || "[accused]"} and {answers.who.victims || "[victim]"}. {answers.what || "[incident details]"}. The manner of occurrence was described as: {answers.how || "[how it happened]"}. Injuries reported: {answers.injuries || "[injury details]"} with severity classified as {answers.severity || "[severity]"}. Financial loss noted: {answers.financial || "[financial details]"}.
      </div>

      <div>
        <h3 className="font-semibold mt-4">Required Sections</h3>
        <ul className="list-disc ml-5 text-sm mt-2">
          {sections.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
