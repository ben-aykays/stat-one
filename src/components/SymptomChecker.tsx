import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  Brain,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  Home,
  Hospital,
  Loader2,
  Stethoscope,
  Thermometer,
  User,
} from 'lucide-react';

const springTransition = {
  type: 'spring',
  stiffness: 300,
  damping: 20,
};

const phaseTransition = {
  type: 'tween',
  duration: 0.4,
  ease: 'easeInOut',
};

const BODY_AREAS = [
  {
    id: 'head',
    label: 'Head & Neurology',
    description: 'Headache, dizziness, confusion, vision changes, speech difficulty.',
    icon: Brain,
  },
  {
    id: 'chest',
    label: 'Chest & Breathing',
    description: 'Chest pain, tightness, shortness of breath, palpitations.',
    icon: HeartPulse,
  },
  {
    id: 'respiratory',
    label: 'Lungs & Cough',
    description: 'Cough, wheeze, fever with breathing changes.',
    icon: Activity,
  },
  {
    id: 'general',
    label: 'Whole Body',
    description: 'Fever, fatigue, body aches, chills, weakness.',
    icon: Activity,
  },
  {
    id: 'other',
    label: 'Other / Not Sure',
    description: 'You’re not sure where it fits. Start here.',
    icon: User,
  },
];

const SYMPTOMS_BY_AREA: Record<
  string,
  { id: string; label: string; severity: number }[]
> = {
  head: [
    { id: 'sudden-severe-headache', label: "Sudden, severe 'worst-ever' headache", severity: 4 },
    { id: 'vision-changes', label: 'New vision changes or double vision', severity: 3 },
    { id: 'speech-issues', label: 'Slurred speech or trouble finding words', severity: 4 },
    { id: 'confusion', label: "Confusion, disorientation, acting 'not themselves'", severity: 4 },
    { id: 'mild-headache', label: 'Mild to moderate headache, gradual onset', severity: 1 },
  ],
  chest: [
    { id: 'crushing-chest-pain', label: 'Crushing chest pain or pressure', severity: 4 },
    { id: 'radiating-pain', label: 'Pain spreading to arm, jaw, or back', severity: 4 },
    { id: 'short-of-breath-rest', label: 'Short of breath at rest', severity: 3 },
    { id: 'mild-chest-discomfort', label: 'Mild chest discomfort with movement or cough', severity: 2 },
  ],
  respiratory: [
    { id: 'severe-breathing', label: 'Struggling to breathe or speak full sentences', severity: 4 },
    { id: 'wheezing', label: 'New or worsening wheezing', severity: 3 },
    { id: 'high-fever', label: 'Fever over 103°F (39.4°C) with cough', severity: 3 },
    { id: 'mild-cough', label: 'Mild cough, no trouble breathing', severity: 1 },
  ],
  general: [
    { id: 'cannot-walk', label: 'Too weak to stand, walk, or drink fluids', severity: 4 },
    { id: 'persistent-high-fever', label: 'Fever >102°F (38.9°C) for 48+ hours', severity: 3 },
    { id: 'moderate-fever-aches', label: 'Fever, aches, but drinking and urinating normally', severity: 2 },
    { id: 'mild-fatigue', label: 'Mild fatigue, no red-flag symptoms', severity: 1 },
  ],
  other: [
    { id: 'severe-sudden-pain', label: 'Sudden, severe pain anywhere', severity: 4 },
    { id: 'worsening-pain', label: 'Pain quickly getting worse', severity: 3 },
    { id: 'minor-cut-sprain', label: 'Minor cut, sprain, or bruise', severity: 1 },
    { id: 'mild-discomfort', label: 'Mild, nagging discomfort', severity: 1 },
  ],
};

function SeverityMeter({ score }: { score: number }) {
  const normalized = Math.max(0, Math.min(score, 4));
  const percent = (normalized / 4) * 100;

  const colorClass =
    normalized <= 1
      ? 'from-emerald-400 via-emerald-500 to-lime-400'
      : normalized === 2
      ? 'from-yellow-300 via-amber-400 to-orange-400'
      : normalized === 3
      ? 'from-orange-400 via-amber-500 to-red-500'
      : 'from-red-500 via-rose-500 to-fuchsia-500';

  const label =
    normalized === 0
      ? 'No concerning symptoms selected yet'
      : normalized <= 1
      ? 'Mild – Typically appropriate for home care or urgent care'
      : normalized === 2
      ? 'Moderate – Urgent care evaluation recommended'
      : normalized === 3
      ? 'High – Same-day urgent care or ER depending on comfort'
      : 'Critical – Consider calling 911 or going to the ER now';

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-300">
        <span className="font-medium tracking-wide text-slate-200">Severity Meter</span>
        <span className="uppercase tracking-[0.18em] text-slate-400">
          {normalized === 0 ? '0 / 4' : `${normalized} / 4`}
        </span>
      </div>
      <div className="relative h-3 overflow-hidden rounded-full bg-slate-900/80 ring-1 ring-slate-700/70">
        <motion.div
          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${colorClass} shadow-[0_0_24px_rgba(248,250,252,0.55)]`}
          animate={{ width: `${percent}%` }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0_0,rgba(255,255,255,0.10),transparent_55%),radial-gradient(circle_at_100%_0,rgba(148,163,184,0.20),transparent_55%)] mix-blend-soft-light" />
      </div>
      <p className="text-[11px] leading-relaxed text-slate-300/90">{label}</p>
    </div>
  );
}

function AnalyzingBar() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
        <Loader2 className="h-3 w-3 animate-spin text-sky-400" />
        <span>Analyzing your answers</span>
      </div>
      <div className="relative h-3 overflow-hidden rounded-full bg-slate-900/80 ring-1 ring-slate-700/70">
        <motion.div
          className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-sky-400 via-sky-300 to-cyan-400 shadow-[0_0_32px_rgba(56,189,248,0.75)]"
          animate={{ x: ['0%', '220%', '0%'] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0_0,rgba(125,211,252,0.25),transparent_55%),radial-gradient(circle_at_100%_0,rgba(56,189,248,0.40),transparent_55%)] mix-blend-soft-light" />
      </div>
      <p className="text-[11px] leading-relaxed text-slate-300/90">
        This quick checker does not replace a medical exam. If anything feels like an emergency,
        trust your instincts and seek immediate care.
      </p>
    </div>
  );
}

export default function SymptomChecker() {
  const [phase, setPhase] = useState(1);
  const [selectedArea, setSelectedArea] = useState<{
    id: string;
    label: string;
    description: string;
    icon: React.ComponentType<any>;
  } | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const symptomsForArea = useMemo(
    () => (selectedArea ? SYMPTOMS_BY_AREA[selectedArea.id] || [] : []),
    [selectedArea]
  );

  const severityScore = useMemo(() => {
    if (!selectedSymptoms.length) return 0;
    const maxSeverity = selectedSymptoms.reduce((max, id) => {
      const symptom = symptomsForArea.find((s) => s.id === id);
      return symptom ? Math.max(max, symptom.severity) : max;
    }, 0);
    return maxSeverity;
  }, [selectedSymptoms, symptomsForArea]);

  const isHighPriority = severityScore >= 3;

  const handleAreaClick = (area: (typeof BODY_AREAS)[number]) => {
    setSelectedArea(area);
    setSelectedSymptoms([]);
    setPhase(2);
  };

  const handleSymptomToggle = (symptomId: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptomId) ? prev.filter((id) => id !== symptomId) : [...prev, symptomId]
    );
  };

  const handleBack = () => {
    if (phase === 3) {
      setPhase(2);
    } else if (phase === 2) {
      setSelectedSymptoms([]);
      setPhase(1);
    }
  };

  const handleContinueFromSymptoms = () => {
    setPhase(3);
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 text-slate-50 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_0,rgba(56,189,248,0.28),transparent_55%),radial-gradient(circle_at_90%_0,rgba(129,140,248,0.22),transparent_55%),radial-gradient(circle_at_50%_100%,rgba(15,23,42,0.95),rgba(15,23,42,1))]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-screen">
        <div className="absolute left-0 top-1/3 h-40 w-40 rounded-full bg-sky-500/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-indigo-500/40 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl justify-center px-4 sm:px-6 lg:px-8">
        <motion.div
          layoutId="symptom-checker-card"
          className="relative w-full overflow-hidden rounded-3xl border border-sky-400/40 bg-slate-900/55 shadow-[0_32px_120px_rgba(15,23,42,0.90)] backdrop-blur-2xl"
        >
          <motion.div
            className="pointer-events-none absolute -inset-[1px] rounded-[1.5rem] bg-[conic-gradient(from_160deg_at_50%_0%,rgba(56,189,248,0.75),rgba(56,189,248,0.15),rgba(15,23,42,0.8),rgba(129,140,248,0.8),rgba(56,189,248,0.9))] opacity-70 mix-blend-screen"
            animate={{ opacity: [0.35, 0.9, 0.35], scale: [1.02, 1.05, 1.02] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="pointer-events-none absolute inset-[1px] rounded-[1.45rem] bg-slate-950/95" />

          <div className="relative z-10 px-6 pb-6 pt-5 sm:px-8 sm:pb-8 sm:pt-6">
            <header className="mb-6 flex items-start justify-between gap-3 sm:mb-8">
              <div className="flex items-center gap-3">
                <motion.div
                  layoutId="symptom-checker-icon"
                  className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/90 via-sky-400/90 to-cyan-400 shadow-[0_0_35px_rgba(56,189,248,0.75)]"
                >
                  <Stethoscope className="h-5 w-5 text-slate-950" />
                </motion.div>
                <div>
                  <motion.h1
                    layoutId="symptom-checker-title"
                    className="text-base font-semibold tracking-tight text-slate-50 sm:text-lg"
                  >
                    Stat One Symptom Checker
                  </motion.h1>
                  <p className="text-[11px] text-slate-300/90 sm:text-xs">
                    Three quick steps to understand how urgent your symptoms may be.
                  </p>
                </div>
              </div>
              <div className="hidden text-right sm:block">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-slate-400">
                  Not for emergencies
                </p>
                <p className="mt-1 text-[11px] text-slate-300/90">
                  If you think you are having a life-threatening emergency, call 911 immediately.
                </p>
              </div>
            </header>

            <div className="mb-5 flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.22em] text-slate-400">
              <div className="flex items-center gap-1.5">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900/80 ring-1 ring-slate-700/70">
                  <span className="text-[10px] font-semibold text-sky-400">{phase}</span>
                </div>
                <span>
                  {phase === 1 && 'Body area'}
                  {phase === 2 && 'Symptoms'}
                  {phase === 3 && 'Recommendation'}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px]">
                <div className="flex h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_0_6px_rgba(56,189,248,0.35)]" />
                <span>Approx. 1–2 minutes</span>
              </div>
            </div>

            <div className="relative min-height-[260px] sm:min-h-[280px]">
              <AnimatePresence mode="wait">
                {phase === 1 && (
                  <motion.div
                    key="phase-1"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={phaseTransition}
                    className="space-y-5"
                  >
                    <div className="space-y-3">
                      <h2 className="text-sm font-medium text-slate-50 sm:text-base">
                        Where is your main concern today?
                      </h2>
                      <p className="text-[11px] leading-relaxed text-slate-300/90 sm:text-xs">
                        Choose the area that best matches your most bothersome symptom. You can
                        mention other concerns when you arrive at Stat One Urgent Care.
                      </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {BODY_AREAS.map((area, idx) => {
                        const Icon = area.icon;
                        return (
                          <motion.button
                            key={area.id}
                            type="button"
                            onClick={() => handleAreaClick(area)}
                            className="group flex h-full flex-col items-start rounded-2xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-left shadow-[0_18px_45px_rgba(15,23,42,0.9)] outline-none transition-colors"
                            whileHover={{
                              scale: 1.05,
                              boxShadow:
                                '0 0 0 1px rgba(56,189,248,0.45), 0 22px 55px rgba(15,23,42,0.95)',
                            }}
                            whileTap={{ scale: 0.98 }}
                            transition={springTransition}
                            custom={idx}
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            <div className="mb-2 flex items-center gap-2">
                              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 ring-1 ring-sky-500/40">
                                <Icon className="h-4 w-4" />
                              </div>
                              <p className="text-xs font-semibold text-slate-50 sm:text-sm">
                                {area.label}
                              </p>
                            </div>
                            <p className="text-[11px] leading-relaxed text-slate-300/90">
                              {area.description}
                            </p>
                            <div className="mt-3 flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.2em] text-sky-400">
                              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-sky-500/15 text-[9px]">
                                <ChevronRight className="h-3 w-3" />
                              </span>
                              <span>Begin smart triage</span>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {phase === 2 && selectedArea && (
                  <motion.div
                    key="phase-2"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={phaseTransition}
                    className="space-y-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <motion.div
                            layoutId="symptom-checker-icon"
                            className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/95 to-cyan-400 shadow-[0_0_32px_rgba(56,189,248,0.8)]"
                          >
                            {(() => {
                              const Icon = selectedArea.icon;
                              return <Icon className="h-4 w-4 text-slate-950" />;
                            })()}
                          </motion.div>
                          <div>
                            <motion.h2
                              layoutId="symptom-checker-title"
                              className="text-sm font-semibold text-slate-50 sm:text-base"
                            >
                              Symptoms in: {selectedArea.label}
                            </motion.h2>
                            <p className="text-[11px] text-slate-300/90 sm:text-xs">
                              Tap all that match how you are feeling. You can choose more than one.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-300/90">
                        <Thermometer className="h-3.5 w-3.5 text-sky-400" />
                        <span>Real-time severity estimate</span>
                      </div>
                    </div>

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {symptomsForArea.map((symptom, idx) => {
                        const isActive = selectedSymptoms.includes(symptom.id);
                        return (
                          <motion.button
                            key={symptom.id}
                            type="button"
                            onClick={() => handleSymptomToggle(symptom.id)}
                            className={`group flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left shadow-[0_14px_38px_rgba(15,23,42,0.9)] outline-none transition-colors ${
                              isActive
                                ? 'border-sky-400/90 bg-sky-500/15 text-sky-50'
                                : 'border-slate-700/80 bg-slate-900/80 text-slate-100 hover:border-sky-500/70'
                            }`}
                            whileHover={{
                              scale: 1.05,
                              boxShadow: isActive
                                ? '0 0 0 1px rgba(56,189,248,0.7), 0 22px 55px rgba(15,23,42,0.95)'
                                : '0 0 0 1px rgba(56,189,248,0.4), 0 22px 55px rgba(15,23,42,0.95)',
                            }}
                            whileTap={{ scale: 0.97 }}
                            initial={{ opacity: 0, y: 22 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ ...springTransition, delay: 0.02 * idx }}
                          >
                            <div className="flex flex-1 flex-col gap-0.5">
                              <p className="text-[11px] font-medium sm:text-[12px]">
                                {symptom.label}
                              </p>
                              <div className="flex items-center gap-1.5 text-[10px] text-slate-300/80">
                                <span
                                  className={`inline-flex h-4 items-center justify-center rounded-full px-2 text-[9px] font-semibold uppercase tracking-[0.18em] ${
                                    symptom.severity >= 4
                                      ? 'bg-red-500/20 text-red-300'
                                      : symptom.severity === 3
                                      ? 'bg-amber-500/20 text-amber-200'
                                      : symptom.severity === 2
                                      ? 'bg-emerald-500/15 text-emerald-200'
                                      : 'bg-slate-700/70 text-slate-200'
                                  }`}
                                >
                                  {symptom.severity >= 4
                                    ? 'Red flag'
                                    : symptom.severity === 3
                                    ? 'Higher risk'
                                    : symptom.severity === 2
                                    ? 'Moderate'
                                    : 'Mild'}
                                </span>
                                <span className="text-slate-400">
                                  Tap to {isActive ? 'remove' : 'select'}
                                </span>
                              </div>
                            </div>
                            <motion.div
                              layout
                              className={`ml-3 flex h-7 w-7 items-center justify-center rounded-full border text-[10px] font-semibold ${
                                isActive
                                  ? 'border-sky-300 bg-sky-400 text-slate-950 shadow-[0_0_16px_rgba(56,189,248,0.85)]'
                                  : 'border-slate-700 bg-slate-900 text-slate-300'
                              }`}
                            >
                              {isActive ? '✓' : '+'}
                            </motion.div>
                          </motion.button>
                        );
                      })}
                    </div>

                    <div className="mt-1 grid gap-4 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                      <SeverityMeter score={severityScore} />
                      <div className="space-y-2.5 rounded-2xl border border-slate-700/70 bg-slate-900/80 p-3.5 text-[11px] text-slate-300/90 shadow-[0_16px_40px_rgba(15,23,42,0.9)]">
                        <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                          <span>When to call 911</span>
                        </div>
                        <p>
                          Call 911 or go to the nearest emergency department for symptoms like:
                        </p>
                        <ul className="mt-1 list-disc space-y-0.5 pl-4">
                          <li>New chest pain with pressure, spreading to arm, jaw, or back.</li>
                          <li>Sudden trouble breathing, blue lips, or unable to speak in sentences.</li>
                          <li>Sudden weakness, facial droop, or difficulty speaking or walking.</li>
                          <li>Confusion, fainting, or feeling like you may pass out.</li>
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}

                {phase === 3 && (
                  <motion.div
                    key="phase-3"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={phaseTransition}
                    className="space-y-5"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-1.5">
                        <h2 className="text-sm font-semibold text-slate-50 sm:text-base">
                          Our impression based on your answers
                        </h2>
                        <p className="text-[11px] leading-relaxed text-slate-300/90 sm:text-xs">
                          This is a guideline only. It does not diagnose or rule out any condition.
                          If anything feels worse than it sounds here, seek care sooner.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-300/90">
                        <Hospital className="h-3.5 w-3.5 text-sky-400" />
                        <span>Stat One Urgent Care – Same-day, walk-in friendly</span>
                      </div>
                    </div>

                    <AnalyzingBar />

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <motion.div
                        className={`relative overflow-hidden rounded-2xl border p-4 shadow-[0_18px_45px_rgba(15,23,42,0.95)] ${
                          isHighPriority
                            ? 'border-sky-400/90 bg-gradient-to-br from-sky-600/35 via-sky-500/18 to-slate-900/95'
                            : 'border-slate-700/85 bg-slate-900/95'
                        }`}
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={springTransition}
                        whileHover={{
                          scale: 1.03,
                          boxShadow:
                            '0 0 0 1px rgba(56,189,248,0.6), 0 25px 60px rgba(15,23,42,0.98)',
                        }}
                      >
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0_0,rgba(56,189,248,0.30),transparent_55%),radial-gradient(circle_at_80%_0,rgba(249,250,251,0.45),transparent_55%)] opacity-60 mix-blend-soft-light" />
                        <div className="relative space-y-2.5">
                          <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/20 text-sky-200 ring-1 ring-sky-300/60">
                              <HeartPulse className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-200">
                                {isHighPriority ? 'High priority' : 'Same-day recommended'}
                              </p>
                              <p className="text-sm font-semibold text-slate-50">
                                Book an urgent care visit at Stat One
                              </p>
                            </div>
                          </div>
                          <p className="text-[11px] leading-relaxed text-slate-100/95">
                            {isHighPriority ? (
                              <>
                                Your answers suggest symptoms that are better evaluated in person as
                                soon as possible. Stat One Urgent Care can perform focused exams,
                                rapid testing, EKGs, and advanced triage to keep you out of the ER
                                when safe.
                              </>
                            ) : (
                              <>
                                While your answers do not suggest immediate red-flag signs, an urgent
                                care visit can help confirm the cause of your symptoms, provide
                                treatment, and keep things from getting worse.
                              </>
                            )}
                          </p>
                          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] text-slate-100/95">
                            {isHighPriority ? (
                              <>
                                <li>Prefer arriving within the next 2–4 hours if possible.</li>
                                <li>Bring a list of medications, allergies, and past conditions.</li>
                                <li>
                                  Go to the ER or call 911 if your symptoms suddenly get much worse.
                                </li>
                              </>
                            ) : (
                              <>
                                <li>Ideal for worsening pain, fevers, or breathing changes.</li>
                                <li>On-site labs and imaging may be available when needed.</li>
                                <li>
                                  Walk-ins are welcome; booking ahead can reduce your wait time.
                                </li>
                              </>
                            )}
                          </ul>
                          <motion.button
                            type="button"
                            className={`mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.2em] transition ${
                              isHighPriority
                                ? 'bg-sky-400 text-slate-950 shadow-[0_0_32px_rgba(56,189,248,0.95)] hover:bg-sky-300'
                                : 'bg-slate-100 text-slate-950 shadow-[0_14px_40px_rgba(15,23,42,0.95)] hover:bg-slate-50'
                            }`}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                          >
                            <span>Book appointment now</span>
                            <ChevronRight className="h-3.5 w-3.5" />
                          </motion.button>
                        </div>
                      </motion.div>

                      <motion.div
                        className="relative overflow-hidden rounded-2xl border border-slate-700/85 bg-slate-950/95 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.95)]"
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ ...springTransition, delay: 0.04 }}
                        whileHover={{
                          scale: 1.03,
                          boxShadow:
                            '0 0 0 1px rgba(148,163,184,0.55), 0 25px 60px rgba(15,23,42,0.98)',
                        }}
                      >
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0_0,rgba(148,163,184,0.35),transparent_55%),radial-gradient(circle_at_80%_0,rgba(248,250,252,0.3),transparent_55%)] opacity-60 mix-blend-soft-light" />
                        <div className="relative space-y-2.5">
                          <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-800/80 text-slate-100 ring-1 ring-slate-600">
                              <Home className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                                Home care guidance
                              </p>
                              <p className="text-sm font-semibold text-slate-50">
                                Supportive care you can start now
                              </p>
                            </div>
                          </div>
                          <p className="text-[11px] leading-relaxed text-slate-200/95">
                            For many mild symptoms, especially when you are otherwise feeling well,
                            home care is appropriate. However, any sudden change, severe pain, or
                            “something is different” feeling should be checked in person.
                          </p>
                          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] text-slate-200/95">
                            <li>Stay hydrated and avoid alcohol or new medications without advice.</li>
                            <li>
                              Use over-the-counter pain or fever reducers as directed on the label.
                            </li>
                            <li>
                              Monitor for new red-flag symptoms like trouble breathing, chest pain, or
                              confusion.
                            </li>
                            <li>
                              If symptoms are not improving within 24–48 hours, schedule urgent care.
                            </li>
                          </ul>
                          <p className="mt-2 text-[10px] leading-relaxed text-slate-400">
                            This tool cannot see or examine you. It may miss serious conditions. When
                            in doubt, choose in-person care over waiting.
                          </p>
                        </div>
                      </motion.div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                      <div className="space-y-2 rounded-2xl border border-slate-700/80 bg-slate-950/95 p-3.5 text-[11px] leading-relaxed text-slate-300/95">
                        <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                          <span>Important disclaimer</span>
                        </div>
                        <p>
                          This symptom checker is for general education and triage guidance only. It
                          does not provide a diagnosis, does not replace a licensed clinician, and
                          does not create a patient–provider relationship with Stat One Urgent Care.
                        </p>
                        <p className="mt-1">
                          If there is disagreement between this tool and your instincts, trust your
                          instincts and seek care right away.
                        </p>
                      </div>
                      <div className="space-y-2 rounded-2xl border border-slate-700/80 bg-slate-950/95 p-3.5 text-[11px] leading-relaxed text-slate-300/95">
                        <div className="mb-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                          <Activity className="h-3.5 w-3.5 text-emerald-400" />
                          <span>ER vs. urgent care</span>
                        </div>
                        <p>
                          Choose the emergency department for chest pain, severe trouble breathing,
                          major trauma, uncontrolled bleeding, stroke-like symptoms, or if you feel
                          your life is in danger.
                        </p>
                        <p className="mt-1">
                          Choose Stat One Urgent Care for fevers, stable breathing issues, most
                          injuries, infections, and sudden but non-life-threatening concerns where
                          you still feel safe traveling by car.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4 text-[11px] text-slate-300/90">
              <div className="flex items-center gap-2">
                {phase > 1 ? (
                  <motion.button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-200 shadow-[0_12px_30px_rgba(15,23,42,0.95)]"
                    whileHover={{
                      scale: 1.05,
                      boxShadow:
                        '0 0 0 1px rgba(148,163,184,0.6), 0 18px 42px rgba(15,23,42,0.98)',
                    }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <ChevronLeft className="h-3 w-3" />
                    <span>Back</span>
                  </motion.button>
                ) : (
                  <span className="text-[10px] text-slate-500">
                    Step 1 of 3 · You can stop anytime.
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {phase === 2 && (
                  <motion.button
                    type="button"
                    onClick={handleContinueFromSymptoms}
                    disabled={!selectedSymptoms.length}
                    className="inline-flex items-center gap-1.5 rounded-full bg-sky-400 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-[0_0_26px_rgba(56,189,248,0.9)] disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300 disabled:shadow-none"
                    whileHover={
                      selectedSymptoms.length
                        ? { scale: 1.07, boxShadow: '0 0 36px rgba(56,189,248,0.95)' }
                        : {}
                    }
                    whileTap={selectedSymptoms.length ? { scale: 0.96 } : {}}
                  >
                    <span>View recommendations</span>
                    <ChevronRight className="h-3 w-3" />
                  </motion.button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

