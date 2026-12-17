'use client';

import React, { useEffect, useState } from 'react';
import {
  Cable,
  Radio,
  Network,
  Sparkles,
  Camera,
  Sun,
  Zap,
  Play,
  RotateCcw,
} from 'lucide-react';

interface PoleNode {
  id: string;
  label: string;
  shortLabel: string;
  accentColor: string;
  ringClass: string;
  badgeClass: string;
  images: string[];
  // Normalized SVG center coordinates in a 300x200 viewBox (3 cols x 2 rows)
  cx: number;
  cy: number;
  icon: React.ComponentType<{ className?: string }>;
}

interface InteractionScenario {
  id: string;
  fromId: string;
  toId: string;
  secondaryId?: string;
  title: string;
  subtitle: string;
  flowColor: string;
}

const POLES: PoleNode[] = [
  {
    id: 'cablage',
    label: 'Câblage Informatique',
    shortLabel: 'Câblage',
    accentColor: '#3b82f6',
    ringClass: 'ring-blue-400 border-blue-400/70 shadow-blue-500/30',
    badgeClass: 'bg-blue-500/20 text-blue-200 border-blue-400/40',
    images: [
      '/images/hero-ecosystem/cablage-1.jpg',
      '/images/hero-ecosystem/cablage-3.jpg',
      '/images/hero-ecosystem/equip-rj45.jpg',
      '/images/hero-ecosystem/cablage-2.jpg',
      '/images/hero-ecosystem/cablage-4.jpg',
    ],
    cx: 50,
    cy: 50,
    icon: Cable,
  },
  {
    id: 'telecom',
    label: 'Télécommunications',
    shortLabel: 'Télécoms',
    accentColor: '#06b6d4',
    ringClass: 'ring-cyan-400 border-cyan-400/70 shadow-cyan-500/30',
    badgeClass: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40',
    images: [
      '/images/hero-ecosystem/telecom-1.jpg',
      '/images/hero-ecosystem/telecom-4.jpg',
      '/images/hero-ecosystem/equip-pylone.jpg',
      '/images/hero-ecosystem/telecom-2.jpg',
      '/images/hero-ecosystem/telecom-3.jpg',
    ],
    cx: 150,
    cy: 50,
    icon: Radio,
  },
  {
    id: 'reseaux',
    label: 'Réseaux Informatiques',
    shortLabel: 'Réseaux',
    accentColor: '#6366f1',
    ringClass: 'ring-indigo-400 border-indigo-400/70 shadow-indigo-500/30',
    badgeClass: 'bg-indigo-500/20 text-indigo-200 border-indigo-400/40',
    images: [
      '/images/hero-ecosystem/reseaux-3.jpg',
      '/images/hero-ecosystem/equip-switch.jpg',
      '/images/hero-ecosystem/reseaux-1.jpg',
      '/images/hero-ecosystem/equip-baie.jpg',
      '/images/hero-ecosystem/reseaux-2.jpg',
      '/images/hero-ecosystem/reseaux-4.jpg',
      '/images/hero-ecosystem/equip-coffret.jpg',
    ],
    cx: 250,
    cy: 50,
    icon: Network,
  },
  {
    id: 'fibre',
    label: 'Fibre Optique',
    shortLabel: 'Fibre',
    accentColor: '#f59e0b',
    ringClass: 'ring-amber-400 border-amber-400/70 shadow-amber-500/30',
    badgeClass: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
    images: [
      '/images/hero-ecosystem/fibre-2.jpg',
      '/images/hero-ecosystem/equip-fibre.jpg',
      '/images/hero-ecosystem/fibre-3.jpg',
      '/images/hero-ecosystem/fibre-1.jpg',
      '/images/hero-ecosystem/fibre-4.jpg',
    ],
    cx: 50,
    cy: 150,
    icon: Sparkles,
  },
  {
    id: 'cameras',
    label: 'Vidéosurveillance',
    shortLabel: 'Caméras',
    accentColor: '#10b981',
    ringClass: 'ring-emerald-400 border-emerald-400/70 shadow-emerald-500/30',
    badgeClass: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40',
    images: [
      '/images/hero-ecosystem/cameras-2.jpg',
      '/images/hero-ecosystem/equip-cctv.jpg',
      '/images/hero-ecosystem/cameras-1.jpg',
      '/images/hero-ecosystem/cameras-3.jpg',
      '/images/hero-ecosystem/cameras-4.jpg',
    ],
    cx: 150,
    cy: 150,
    icon: Camera,
  },
  {
    id: 'solaire',
    label: 'Énergie Solaire',
    shortLabel: 'Solaire',
    accentColor: '#eab308',
    ringClass: 'ring-yellow-400 border-yellow-400/70 shadow-yellow-500/30',
    badgeClass: 'bg-yellow-500/20 text-yellow-200 border-yellow-400/40',
    images: [
      '/images/hero-ecosystem/solaire-1.jpg',
      '/images/hero-ecosystem/equip-onduleur.jpg',
      '/images/hero-ecosystem/solaire-3.jpg',
      '/images/hero-ecosystem/solaire-2.jpg',
      '/images/hero-ecosystem/solaire-4.jpg',
    ],
    cx: 250,
    cy: 150,
    icon: Sun,
  },
];

const INTERACTION_SCENARIOS: InteractionScenario[] = [
  {
    id: 'solaire-reseaux',
    fromId: 'solaire',
    toId: 'reseaux',
    secondaryId: 'cablage',
    title: 'Énergie Solaire ↔ Cœur Réseau',
    subtitle: 'Alimentation continue des baies & switches',
    flowColor: '#facc15',
  },
  {
    id: 'fibre-cablage',
    fromId: 'fibre',
    toId: 'cablage',
    secondaryId: 'reseaux',
    title: 'Fibre Optique ↔ Câblage RJ45',
    subtitle: 'Liaison très haut débit vers postes & serveurs',
    flowColor: '#f59e0b',
  },
  {
    id: 'cameras-telecom',
    fromId: 'cameras',
    toId: 'telecom',
    secondaryId: 'reseaux',
    title: 'Vidéosurveillance ↔ Télécoms',
    subtitle: 'Supervision IP sécurisée multi-sites 24/7',
    flowColor: '#10b981',
  },
  {
    id: 'solaire-telecom',
    fromId: 'solaire',
    toId: 'telecom',
    secondaryId: 'cameras',
    title: 'Solaire Autonome ↔ Relais Télécoms',
    subtitle: 'Sites isolés alimentés & surveillés en continu',
    flowColor: '#38bdf8',
  },
];

const ACTIVATION_DELAY_SECONDS = 30;
const SCENARIO_INTERVAL_MS = 4500;

export default function HeroInteractiveEcosystem() {
  const [secondsLeft, setSecondsLeft] = useState<number>(ACTIVATION_DELAY_SECONDS);
  const [isInteracting, setIsInteracting] = useState<boolean>(false);
  const [scenarioIndex, setScenarioIndex] = useState<number>(0);
  const [imageIndices, setImageIndices] = useState<Record<string, number>>(() =>
    Object.fromEntries(POLES.map((p) => [p.id, 0]))
  );
  const [selectedPoleId, setSelectedPoleId] = useState<string | null>(null);

  // 30-second countdown before automatic inter-image interaction begins
  useEffect(() => {
    if (isInteracting) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsInteracting(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isInteracting]);

  // Once interacting (after 30s or manually triggered), cycle connected pairs & swap decomposed photos
  useEffect(() => {
    if (!isInteracting) return;

    const cycleTimer = setInterval(() => {
      setScenarioIndex((prev) => {
        const nextIdx = (prev + 1) % INTERACTION_SCENARIOS.length;
        const nextScenario = INTERACTION_SCENARIOS[nextIdx];

        setImageIndices((curr) => {
          const updated = { ...curr };
          for (const pole of POLES) {
            if (
              pole.id === nextScenario.fromId ||
              pole.id === nextScenario.toId ||
              pole.id === nextScenario.secondaryId
            ) {
              updated[pole.id] = (curr[pole.id] + 1) % pole.images.length;
            }
          }
          return updated;
        });

        return nextIdx;
      });
    }, SCENARIO_INTERVAL_MS);

    return () => clearInterval(cycleTimer);
  }, [isInteracting]);

  const activeScenario = INTERACTION_SCENARIOS[scenarioIndex];
  const poleMap = Object.fromEntries(POLES.map((p) => [p.id, p]));

  const handleCardClick = (poleId: string) => {
    // Allow immediate manual interaction if user clicks any simple image
    setSelectedPoleId(poleId);
    setImageIndices((curr) => {
      const pole = poleMap[poleId];
      return {
        ...curr,
        [poleId]: (curr[poleId] + 1) % pole.images.length,
      };
    });

    const matchingScenarioIdx = INTERACTION_SCENARIOS.findIndex(
      (s) => s.fromId === poleId || s.toId === poleId
    );
    if (matchingScenarioIdx !== -1) {
      setScenarioIndex(matchingScenarioIdx);
    }
    if (!isInteracting) {
      setIsInteracting(true);
      setSecondsLeft(0);
    }
  };

  const handleResetTimer = () => {
    setIsInteracting(false);
    setSelectedPoleId(null);
    setSecondsLeft(ACTIVATION_DELAY_SECONDS);
    setScenarioIndex(0);
    setImageIndices(Object.fromEntries(POLES.map((p) => [p.id, 0])));
  };

  const fromPole = poleMap[activeScenario.fromId];
  const toPole = poleMap[activeScenario.toId];
  const secondaryPole = activeScenario.secondaryId
    ? poleMap[activeScenario.secondaryId]
    : null;

  const progressPercent = isInteracting
    ? 100
    : ((ACTIVATION_DELAY_SECONDS - secondsLeft) / ACTIVATION_DELAY_SECONDS) * 100;

  return (
    <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-blue-500/10 bg-slate-950/90 backdrop-blur-md">
      {/* Interactive Stage */}
      <div className="relative h-[430px] sm:h-[490px] w-full p-4 sm:p-5 flex flex-col">
        {/* Top status header (kept left-aligned so top-right floating badge never overlaps) */}
        <div className="relative z-10 flex items-center justify-start gap-2 pb-2 pr-36 sm:pr-44">
          <span
            className={`h-2 w-2 rounded-full shrink-0 ${
              isInteracting ? 'bg-emerald-400 animate-ping' : 'bg-blue-400 animate-pulse'
            }`}
          />
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-300 truncate">
            {isInteracting
              ? 'Interaction inter-systèmes active'
              : `Interaction auto dans ${secondsLeft}s`}
          </span>
        </div>

        {/* Countdown / progress bar */}
        <div className="relative z-10 h-1 w-full bg-white/10 rounded-full overflow-hidden mb-3 shrink-0">
          <div
            className={`h-full transition-all duration-1000 ease-linear ${
              isInteracting
                ? 'bg-gradient-to-r from-emerald-400 via-blue-400 to-amber-400'
                : 'bg-gradient-to-r from-blue-500 to-emerald-400'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Decomposed Simple Images Grid + SVG Inter-Image Connections */}
        <div className="relative flex-1 min-h-0 grid grid-cols-3 grid-rows-2 gap-2.5 sm:gap-3">
          {/* Connecting SVG Overlay (visible during interaction) */}
          <svg
            viewBox="0 0 300 200"
            preserveAspectRatio="none"
            className={`pointer-events-none absolute inset-0 w-full h-full z-10 transition-opacity duration-700 ${
              isInteracting ? 'opacity-100' : 'opacity-20'
            }`}
          >
            {/* Base subtle mesh lines */}
            <line x1="50" y1="50" x2="150" y2="50" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
            <line x1="150" y1="50" x2="250" y2="50" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
            <line x1="50" y1="150" x2="150" y2="150" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
            <line x1="150" y1="150" x2="250" y2="150" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
            <line x1="50" y1="50" x2="50" y2="150" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
            <line x1="150" y1="50" x2="150" y2="150" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />
            <line x1="250" y1="50" x2="250" y2="150" stroke="rgba(148,163,184,0.18)" strokeWidth="1" />

            {/* Active Interacting Flow Lines */}
            {isInteracting && (
              <>
                <line
                  x1={fromPole.cx}
                  y1={fromPole.cy}
                  x2={toPole.cx}
                  y2={toPole.cy}
                  stroke={activeScenario.flowColor}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="animate-soti-flow"
                />
                {secondaryPole && (
                  <line
                    x1={toPole.cx}
                    y1={toPole.cy}
                    x2={secondaryPole.cx}
                    y2={secondaryPole.cy}
                    stroke={activeScenario.flowColor}
                    strokeOpacity="0.65"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    className="animate-soti-flow"
                  />
                )}
                {/* Pulse Nodes */}
                <circle
                  cx={fromPole.cx}
                  cy={fromPole.cy}
                  r="5"
                  fill={activeScenario.flowColor}
                  className="animate-ping"
                />
                <circle
                  cx={toPole.cx}
                  cy={toPole.cy}
                  r="5"
                  fill={activeScenario.flowColor}
                  className="animate-ping"
                />
              </>
            )}
          </svg>

          {POLES.map((pole) => {
            const Icon = pole.icon;
            const currentImage = pole.images[imageIndices[pole.id] % pole.images.length];
            const isPrimaryActive =
              isInteracting &&
              (pole.id === activeScenario.fromId || pole.id === activeScenario.toId);
            const isSecondaryActive =
              isInteracting && pole.id === activeScenario.secondaryId;
            const isSelected = selectedPoleId === pole.id;

            return (
              <button
                key={pole.id}
                type="button"
                onClick={() => handleCardClick(pole.id)}
                className={`group relative min-h-0 h-full w-full rounded-2xl overflow-hidden border text-left transition-all duration-700 focus:outline-none ${
                  isPrimaryActive
                    ? `z-20 scale-[1.04] ring-2 shadow-lg ${pole.ringClass}`
                    : isSecondaryActive
                    ? 'z-20 scale-[1.01] border-white/40 shadow-md'
                    : isInteracting
                    ? 'z-0 opacity-60 hover:opacity-100 border-white/10'
                    : 'z-10 border-white/15 hover:border-white/40 hover:scale-[1.02]'
                } ${isSelected ? 'ring-1 ring-white/50' : ''}`}
              >
                {/* Simple decomposed image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={currentImage}
                  alt={pole.label}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient overlay for legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/90 via-[#0A2540]/20 to-transparent" />

                {/* Active interaction spark badge */}
                {isPrimaryActive && (
                  <div className="absolute top-1.5 right-1.5 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-slate-950/80 border border-white/20 backdrop-blur-sm">
                    <Zap className="h-2.5 w-2.5 text-amber-400 animate-pulse" />
                  </div>
                )}

                {/* Minimal pole label */}
                <div className="absolute bottom-1.5 inset-x-1.5 flex items-center gap-1.5">
                  <span
                    className={`inline-flex items-center justify-center h-5 w-5 rounded-md border backdrop-blur-sm shrink-0 ${pole.badgeClass}`}
                  >
                    <Icon className="h-3 w-3" />
                  </span>
                  <span className="text-[11px] font-semibold text-white truncate drop-shadow">
                    {pole.shortLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom spacer for the overlaid info bar */}
        <div className="h-16 shrink-0" />
      </div>

      {/* Bottom Bar Info */}
      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 bg-[#0A2540]/90 backdrop-blur-md border-t border-white/10 flex items-center justify-between gap-3 z-30">
        <div className="flex items-center space-x-3 min-w-0">
          <span
            className={`flex h-3 w-3 rounded-full shrink-0 ${
              isInteracting ? 'bg-emerald-400 animate-ping' : 'bg-blue-400 animate-pulse'
            }`}
          />
          <div className="min-w-0">
            <p className="text-xs font-bold text-white uppercase tracking-wider truncate">
              {isInteracting ? activeScenario.title : 'Écosystème Technologique SoTI'}
            </p>
            <p className="text-[11px] text-slate-300 truncate">
              {isInteracting
                ? activeScenario.subtitle
                : '6 pôles décomposés • Interaction auto après 30s'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {!isInteracting ? (
            <button
              type="button"
              onClick={() => {
                setIsInteracting(true);
                setSecondsLeft(0);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-950/80 hover:bg-blue-900 border border-blue-700/60 text-[11px] font-mono text-blue-300 transition-colors"
              title="Déclencher l'interaction maintenant"
            >
              <Play className="h-2.5 w-2.5" />
              <span>{secondsLeft}s</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleResetTimer}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/60 text-[11px] font-mono text-emerald-300 transition-colors"
              title="Réinitialiser le minuteur de 30 secondes"
            >
              <RotateCcw className="h-2.5 w-2.5" />
              <span>Connecté</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
