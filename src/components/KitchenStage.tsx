import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUp,
  Check,
  ChefHat,
  Flame,
  Hand,
  Lightbulb,
  Snowflake,
  Utensils,
  X,
} from 'lucide-react';
import type { IngredientId, Recipe, RecipeStep } from '../data/recipes';
import { CookingTimer } from './CookingTimer';
import { DishArtwork } from './DishArtwork';
import { IngredientGraphic } from './FoodIllustrations';
import {
  playChop,
  playOvenDing,
  playPop,
  playSizzleTick,
  playSplash,
  playStirTick,
  playTimerTick,
} from '../utils/soundEngine';

interface KitchenStageProps {
  recipe: Recipe;
  step: RecipeStep;
  stepIndex: number;
  totalSteps: number;
  soundEnabled: boolean;
  onStepComplete: () => void;
}

interface PlacedTopping {
  uid: number;
  id: IngredientId;
  x: number;
  y: number;
  rotate: number;
}

interface ChopSlashEffect {
  uid: number;
  itemId: IngredientId;
  angle: number;
}

interface DragGatherState {
  id: IngredientId;
  name: string;
  liquid?: boolean;
  startX: number;
  startY: number;
  x: number;
  y: number;
  pointerId: number;
  isOverBowl: boolean;
}

interface PourBurst {
  uid: number;
  id: IngredientId;
  liquid?: boolean;
}

interface SwirlRipple {
  uid: number;
  x: number;
  y: number;
}

const MASCOT_AVATAR = '/src/assets/images/chefe_laura_mascot_1795290234607.jpg';
const STEP_HINT_DELAY_MS = 30000;

const TOPPING_SPOTS = [
  { x: 38, y: 38, rotate: -12 },
  { x: 60, y: 36, rotate: 14 },
  { x: 48, y: 50, rotate: -4 },
  { x: 34, y: 58, rotate: 18 },
  { x: 64, y: 56, rotate: -15 },
  { x: 50, y: 32, rotate: 8 },
  { x: 48, y: 65, rotate: -8 },
  { x: 28, y: 46, rotate: 12 },
  { x: 70, y: 46, rotate: -10 },
];

/** Cute rounded child-safe wooden kitchen knife ("faquinha") */
const KidKnifeGraphic: React.FC<{ slicing?: boolean }> = ({ slicing }) => (
  <svg
    viewBox="0 0 110 64"
    className={`w-24 h-14 drop-shadow-md transition-transform duration-100 ${
      slicing ? '-rotate-25 scale-105' : '-rotate-12'
    }`}
    aria-hidden="true"
  >
    {/* Wooden handle */}
    <rect
      x="62"
      y="20"
      width="42"
      height="16"
      rx="8"
      fill="#C88A4B"
      stroke="#7C4D25"
      strokeWidth="2.5"
    />
    <circle cx="75" cy="28" r="2.3" fill="#FDE68A" />
    <circle cx="91" cy="28" r="2.3" fill="#FDE68A" />
    {/* Child-safe rounded blade */}
    <path
      d="M64 20 L18 20 Q6 20 6 30 Q6 42 22 42 L64 38 Z"
      fill="#EDF2F7"
      stroke="#718096"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Blade shine */}
    <path
      d="M16 25 L56 25"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinecap="round"
      opacity="0.9"
    />
  </svg>
);

export const KitchenStage: React.FC<KitchenStageProps> = ({
  recipe,
  step,
  stepIndex,
  totalSteps,
  soundEnabled,
  onStepComplete,
}) => {
  // ===== CHOP STATE (Swipe with Faquinha) =====
  const [chopCounts, setChopCounts] = useState<Record<string, number>>({});
  const chopCountsRef = useRef<Record<string, number>>({});
  const boardRef = useRef<HTMLDivElement | null>(null);
  const chopItemRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const lastChopAtRef = useRef<Record<string, number>>({});
  const chopDownInfoRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    lastX: number;
    lastY: number;
    moved: boolean;
  } | null>(null);
  const [knifePos, setKnifePos] = useState<{ x: number; y: number } | null>(null);
  const [knifeSlicing, setKnifeSlicing] = useState(false);
  const [slashEffects, setSlashEffects] = useState<ChopSlashEffect[]>([]);

  // ===== GATHER STATE (Drag & Pour into Bowl) =====
  const [gatheredIds, setGatheredIds] = useState<IngredientId[]>([]);
  const gatheredIdsRef = useRef<IngredientId[]>([]);
  const bowlRef = useRef<HTMLDivElement | null>(null);
  const [dragGather, setDragGather] = useState<DragGatherState | null>(null);
  const dragGatherRef = useRef<DragGatherState | null>(null);
  const [gatherHint, setGatherHint] = useState(false);
  const [pourBurst, setPourBurst] = useState<PourBurst | null>(null);

  // ===== MIX STATE (Pass Finger Inside Bowl) =====
  const [mixProgress, setMixProgress] = useState(0);
  const mixProgressRef = useRef(0);
  const [spoonAngle, setSpoonAngle] = useState(0);
  const [spoonOffset, setSpoonOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isStirring, setIsStirring] = useState(false);
  const [swirlRipples, setSwirlRipples] = useState<SwirlRipple[]>([]);
  const mixBowlRef = useRef<HTMLDivElement | null>(null);
  const lastStirSoundRef = useRef(0);
  const lastMixPointerRef = useRef<{ x: number; y: number } | null>(null);
  const activeMixPointerIdRef = useRef<number | null>(null);

  // ===== COOK & DECORATE STATE =====
  const [cookState, setCookState] = useState<'idle' | 'cooking' | 'done'>('idle');
  const [cookProgress, setCookProgress] = useState(0);
  const [placedToppings, setPlacedToppings] = useState<PlacedTopping[]>([]);

  // ===== 30s INACTIVITY HINT BUBBLE STATE =====
  const [showHintBubble, setShowHintBubble] = useState(false);
  const [hintAvatarError, setHintAvatarError] = useState(false);
  const hintSpokenRef = useRef(false);

  // Keep refs synced
  useEffect(() => {
    chopCountsRef.current = chopCounts;
  }, [chopCounts]);

  useEffect(() => {
    gatheredIdsRef.current = gatheredIds;
  }, [gatheredIds]);

  useEffect(() => {
    mixProgressRef.current = mixProgress;
  }, [mixProgress]);

  useEffect(() => {
    dragGatherRef.current = dragGather;
  }, [dragGather]);

  // Reset local step state & speak prompt when step changes
  useEffect(() => {
    setChopCounts({});
    chopCountsRef.current = {};
    lastChopAtRef.current = {};
    chopDownInfoRef.current = null;
    setKnifePos(null);
    setKnifeSlicing(false);
    setSlashEffects([]);

    setGatheredIds([]);
    gatheredIdsRef.current = [];
    setDragGather(null);
    dragGatherRef.current = null;
    setGatherHint(false);
    setPourBurst(null);

    setMixProgress(0);
    mixProgressRef.current = 0;
    setSpoonAngle(0);
    setSpoonOffset({ x: 0, y: 0 });
    setIsStirring(false);
    setSwirlRipples([]);
    lastMixPointerRef.current = null;
    activeMixPointerIdRef.current = null;

    setCookState('idle');
    setCookProgress(0);
    setPlacedToppings([]);
    setShowHintBubble(false);
    hintSpokenRef.current = false;
  }, [step.id]);

  // Cooking timer loop (5-second animated countdown with tick-tock & finish chime)
  useEffect(() => {
    if (step.type !== 'cook' || cookState !== 'cooking') return;

    let frame = 0;
    let lastSecond = 6;
    const interval = window.setInterval(() => {
      frame += 1;
      setCookProgress((prev) => {
        const next = Math.min(100, prev + 1);
        const currentSecond = Math.max(1, Math.ceil(((100 - next) / 100) * 5));
        if (next < 100 && currentSecond !== lastSecond) {
          lastSecond = currentSecond;
          playTimerTick(soundEnabled, currentSecond <= 2);
        } else if (frame % 7 === 0 && next < 100) {
          playSizzleTick(soundEnabled);
        }
        if (next >= 100) {
          window.clearInterval(interval);
          setCookState('done');
          playOvenDing(soundEnabled);
        }
        return next;
      });
    }, 50);

    return () => window.clearInterval(interval);
  }, [cookState, step.type, soundEnabled]);

  const isStepFinished = (() => {
    switch (step.type) {
      case 'chop':
        return step.items.every((item) => (chopCounts[item.id] ?? 0) >= 3);
      case 'gather':
        return step.items.every((item) => gatheredIds.includes(item.id));
      case 'mix':
        return mixProgress >= 100;
      case 'cook':
        return cookState === 'done';
      case 'decorate':
        return placedToppings.length >= 2;
    }
  })();

  // Show Chefe Laura's extra hint bubble if a step takes more than 30 seconds
  useEffect(() => {
    if (isStepFinished || (step.type === 'cook' && cookState === 'cooking')) {
      setShowHintBubble(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setShowHintBubble(true);
    }, STEP_HINT_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [step.id, isStepFinished, step.type, cookState]);

  const hintInfo = (() => {
    switch (step.type) {
      case 'chop': {
        const nextItem = step.items.find((i) => (chopCounts[i.id] ?? 0) < 3) || step.items[0];
        return {
          text: `Passe o dedo com a faquinha por cima do ${nextItem?.name || 'ingrediente'} até completar 3 cortes!`,
          targetItem: nextItem,
        };
      }
      case 'gather': {
        const nextItem = step.items.find((i) => !gatheredIds.includes(i.id)) || step.items[0];
        const vessel = step.vesselLabel?.toLowerCase() || 'tigela';
        return {
          text: `Segure ${nextItem?.name || 'o ingrediente'} com o dedo e arraste até dentro da ${vessel} para despejar!`,
          targetItem: nextItem,
        };
      }
      case 'mix':
        return {
          text: 'Encoste o dedo dentro da tigela e mexa em círculos sem parar até completar 100%!',
          targetItem: step.items[0],
        };
      case 'cook':
        return {
          text:
            step.cookMethod === 'oven'
              ? 'Toque no botão grande "Ligar Forno!" que está piscando para assar!'
              : step.cookMethod === 'fridge'
                ? 'Toque no botão azul "Colocar na Geladeira!" para deixar bem geladinho!'
                : 'Toque no botão "Cozinhar Agora!" para ligar a panela!',
          targetItem: undefined,
        };
      case 'decorate':
        return {
          text: 'Toque nos enfeites aqui embaixo para deixar o prato bem bonito!',
          targetItem: step.items[0],
        };
    }
  })();

  useEffect(() => {
    if (!showHintBubble || isStepFinished) return;
    if (!hintSpokenRef.current) {
      hintSpokenRef.current = true;
      playPop(soundEnabled);
    }
  }, [showHintBubble, isStepFinished, soundEnabled]);

  // ===== CHOP HANDLERS (Swipe Faquinha) =====
  const triggerChopOnItem = useCallback(
    (id: IngredientId, angle = -15) => {
      const current = chopCountsRef.current[id] ?? 0;
      if (current >= 3) return;

      const now = Date.now();
      if (now - (lastChopAtRef.current[id] ?? 0) < 210) return;
      lastChopAtRef.current[id] = now;

      playChop(soundEnabled);
      setKnifeSlicing(true);
      window.setTimeout(() => setKnifeSlicing(false), 120);

      const effectUid = now + Math.random();
      setSlashEffects((prev) => [...prev.slice(-4), { uid: effectUid, itemId: id, angle }]);
      window.setTimeout(() => {
        setSlashEffects((prev) => prev.filter((e) => e.uid !== effectUid));
      }, 340);

      const next = current + 1;
      const updated = { ...chopCountsRef.current, [id]: next };
      chopCountsRef.current = updated;
      setChopCounts(updated);

      if (next === 3) {
        const allDone = step.items.every((it) => (updated[it.id] ?? 0) >= 3);
        if (allDone) {
          playPop(soundEnabled);
          setKnifePos(null);
        }
      }
    },
    [soundEnabled, step.items],
  );

  const checkChopHitAt = useCallback(
    (clientX: number, clientY: number, dx: number, dy: number) => {
      const angle = Math.max(-35, Math.min(35, (Math.atan2(dy, dx) * 180) / Math.PI || -15));
      for (const item of step.items) {
        if ((chopCountsRef.current[item.id] ?? 0) >= 3) continue;
        const el = chopItemRefs.current[item.id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const pad = 12;
        if (
          clientX >= rect.left - pad &&
          clientX <= rect.right + pad &&
          clientY >= rect.top - pad &&
          clientY <= rect.bottom + pad
        ) {
          triggerChopOnItem(item.id, angle);
        }
      }
    },
    [step.items, triggerChopOnItem],
  );

  const updateKnifeRelativePos = (clientX: number, clientY: number) => {
    const board = boardRef.current;
    if (!board) return;
    const rect = board.getBoundingClientRect();
    setKnifePos({
      x: clientX - rect.left,
      y: clientY - rect.top,
    });
  };

  const handleBoardPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isStepFinished) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    chopDownInfoRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      moved: false,
    };
    updateKnifeRelativePos(e.clientX, e.clientY);
  };

  const handleBoardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const info = chopDownInfoRef.current;
    if (!info || info.pointerId !== e.pointerId || isStepFinished) return;

    updateKnifeRelativePos(e.clientX, e.clientY);
    const totalMove = Math.hypot(e.clientX - info.startX, e.clientY - info.startY);
    const stepMove = Math.hypot(e.clientX - info.lastX, e.clientY - info.lastY);
    if (totalMove > 10) {
      info.moved = true;
    }

    if (stepMove >= 16) {
      checkChopHitAt(e.clientX, e.clientY, e.clientX - info.lastX, e.clientY - info.lastY);
      info.lastX = e.clientX;
      info.lastY = e.clientY;
    }
  };

  const handleBoardPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const info = chopDownInfoRef.current;
    if (!info || info.pointerId !== e.pointerId) return;

    // Gentle tap fallback if Laura taps right onto an item instead of swiping
    if (!info.moved && !isStepFinished) {
      checkChopHitAt(e.clientX, e.clientY, 1, -0.3);
      window.setTimeout(() => {
        if (!chopDownInfoRef.current) setKnifePos(null);
      }, 240);
    } else {
      setKnifePos(null);
    }

    chopDownInfoRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // ===== GATHER HANDLERS (Drag & Pour into Bowl) =====
  const completeGatherItem = useCallback(
    (id: IngredientId, isLiquid?: boolean) => {
      if (gatheredIdsRef.current.includes(id)) return;
      if (isLiquid) {
        playSplash(soundEnabled);
      } else {
        playPop(soundEnabled);
      }

      const burstUid = Date.now() + Math.random();
      setPourBurst({ uid: burstUid, id, liquid: isLiquid });
      window.setTimeout(() => {
        setPourBurst((curr) => (curr?.uid === burstUid ? null : curr));
      }, 550);

      const next = [...gatheredIdsRef.current, id];
      gatheredIdsRef.current = next;
      setGatheredIds(next);
      setGatherHint(false);
    },
    [soundEnabled],
  );

  const isPointOverBowl = (clientX: number, clientY: number) => {
    const bowl = bowlRef.current;
    if (!bowl) return false;
    const rect = bowl.getBoundingClientRect();
    const pad = 44;
    return (
      clientX >= rect.left - pad &&
      clientX <= rect.right + pad &&
      clientY >= rect.top - pad &&
      clientY <= rect.bottom + pad
    );
  };

  useEffect(() => {
    if (step.type !== 'gather') return;

    const handleWindowMove = (e: PointerEvent) => {
      const current = dragGatherRef.current;
      if (!current || current.pointerId !== e.pointerId) return;
      const overBowl = isPointOverBowl(e.clientX, e.clientY);
      const updated: DragGatherState = {
        ...current,
        x: e.clientX,
        y: e.clientY,
        isOverBowl: overBowl,
      };
      dragGatherRef.current = updated;
      setDragGather(updated);
    };

    const handleWindowUp = (e: PointerEvent) => {
      const current = dragGatherRef.current;
      if (!current || current.pointerId !== e.pointerId) return;

      const overBowl = isPointOverBowl(e.clientX, e.clientY);
      if (overBowl) {
        completeGatherItem(current.id, current.liquid);
      } else {
        // Show gentle hint if released outside the bowl
        setGatherHint(true);
      }

      dragGatherRef.current = null;
      setDragGather(null);
    };

    window.addEventListener('pointermove', handleWindowMove);
    window.addEventListener('pointerup', handleWindowUp);
    window.addEventListener('pointercancel', handleWindowUp);
    return () => {
      window.removeEventListener('pointermove', handleWindowMove);
      window.removeEventListener('pointerup', handleWindowUp);
      window.removeEventListener('pointercancel', handleWindowUp);
    };
  }, [step.type, completeGatherItem]);

  const handleStartDragGather = (
    e: React.PointerEvent<HTMLDivElement>,
    item: RecipeStep['items'][number],
  ) => {
    if (gatheredIdsRef.current.includes(item.id)) return;
    e.preventDefault();
    setGatherHint(false);
    const initial: DragGatherState = {
      id: item.id,
      name: item.name,
      liquid: item.liquid,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      pointerId: e.pointerId,
      isOverBowl: isPointOverBowl(e.clientX, e.clientY),
    };
    dragGatherRef.current = initial;
    setDragGather(initial);
  };

  // ===== MIX HANDLERS (Pass Finger Inside Bowl) =====
  const advanceMix = useCallback(
    (amount: number, relX?: number, relY?: number) => {
      if (mixProgressRef.current >= 100) return;

      const now = Date.now();
      if (now - lastStirSoundRef.current > 140) {
        playStirTick(soundEnabled);
        lastStirSoundRef.current = now;
      }

      if (typeof relX === 'number' && typeof relY === 'number') {
        const clampedX = Math.max(-72, Math.min(72, relX));
        const clampedY = Math.max(-44, Math.min(44, relY));
        setSpoonOffset({ x: clampedX, y: clampedY });
        setSpoonAngle(clampedX * 0.45);

        if (now % 3 === 0) {
          const rippleUid = now + Math.random();
          setSwirlRipples((prev) => [...prev.slice(-4), { uid: rippleUid, x: clampedX, y: clampedY }]);
          window.setTimeout(() => {
            setSwirlRipples((prev) => prev.filter((r) => r.uid !== rippleUid));
          }, 420);
        }
      } else {
        setSpoonAngle((prev) => prev + 36);
      }

      const next = Math.min(100, Math.round(mixProgressRef.current + amount));
      if (next >= 100 && mixProgressRef.current < 100) {
        playOvenDing(soundEnabled);
        setIsStirring(false);
      }
      mixProgressRef.current = next;
      setMixProgress(next);
    },
    [soundEnabled],
  );

  const updateMixFromClientPoint = (clientX: number, clientY: number) => {
    const bowl = mixBowlRef.current;
    if (!bowl || mixProgressRef.current >= 100) return;

    const rect = bowl.getBoundingClientRect();
    const relX = clientX - (rect.left + rect.width / 2);
    const relY = clientY - (rect.top + rect.height / 2);
    const pt = { x: clientX, y: clientY };

    if (lastMixPointerRef.current) {
      const dist = Math.hypot(pt.x - lastMixPointerRef.current.x, pt.y - lastMixPointerRef.current.y);
      if (dist > 10) {
        advanceMix(Math.min(8, Math.max(3, dist * 0.14)), relX, relY);
        lastMixPointerRef.current = pt;
      } else {
        // Keep spoon responsive under finger even on small micro-movements
        setSpoonOffset({
          x: Math.max(-72, Math.min(72, relX)),
          y: Math.max(-44, Math.min(44, relY)),
        });
      }
    } else {
      lastMixPointerRef.current = pt;
      setSpoonOffset({
        x: Math.max(-72, Math.min(72, relX)),
        y: Math.max(-44, Math.min(44, relY)),
      });
    }
  };

  const handleMixPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mixProgressRef.current >= 100) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    activeMixPointerIdRef.current = e.pointerId;
    setIsStirring(true);
    lastMixPointerRef.current = { x: e.clientX, y: e.clientY };
    updateMixFromClientPoint(e.clientX, e.clientY);
  };

  const handleMixPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mixProgressRef.current >= 100) return;
    // On tablet touch, require active press; on mouse hover or drag also respond smoothly
    if (e.pointerType === 'touch' && activeMixPointerIdRef.current !== e.pointerId) return;
    if (e.pointerType !== 'touch' && e.buttons === 0 && !isStirring) {
      // Allow gentle mouse-over stirring as well if moving inside bowl
      updateMixFromClientPoint(e.clientX, e.clientY);
      return;
    }
    updateMixFromClientPoint(e.clientX, e.clientY);
  };

  const handleMixPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeMixPointerIdRef.current === e.pointerId) {
      activeMixPointerIdRef.current = null;
    }
    setIsStirring(false);
    lastMixPointerRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // ===== DECORATE HANDLER =====
  const handleAddTopping = (id: IngredientId) => {
    playPop(soundEnabled);
    const spot = TOPPING_SPOTS[placedToppings.length % TOPPING_SPOTS.length];
    const jitterX = ((placedToppings.length * 7) % 9) - 4;
    const jitterY = ((placedToppings.length * 5) % 9) - 4;
    setPlacedToppings((prev) => [
      ...prev,
      {
        uid: Date.now() + Math.random(),
        id,
        x: spot.x + jitterX,
        y: spot.y + jitterY,
        rotate: spot.rotate,
      },
    ]);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-6">
      {/* Friendly Prompt Banner with big Replay Voice button */}
      <div className="w-full bg-white rounded-3xl px-6 py-4 shadow-sm border border-[#E7DFD3] flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <span
            className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-display text-xl font-bold shrink-0 tabular-nums"
            style={{ backgroundColor: recipe.accentColor }}
          >
            {stepIndex + 1}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#7A6B5D]">
              {recipe.title} · Passo {stepIndex + 1} de {totalSteps}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2D241E] leading-snug">
              {step.voicePrompt}
            </h2>
          </div>
        </div>
      </div>

      {/* 30s Extra Visual Hint Speech Bubble from Chefe Laura */}
      <AnimatePresence>
        {showHintBubble && !isStepFinished && (
          <motion.aside
            aria-label="Dica da Chefe Laura"
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className="w-full flex items-center gap-3 sm:gap-4"
          >
            {/* Chefe Laura Mini Portrait */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-[3px] border-[#F59E0B] bg-[#FFFBEB] shadow-sm shrink-0 flex items-center justify-center">
              {!hintAvatarError ? (
                <img
                  src={MASCOT_AVATAR}
                  alt="Chefe Laura dando uma dica"
                  referrerPolicy="no-referrer"
                  onError={() => setHintAvatarError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <ChefHat className="w-9 h-9 text-[#D97706]" />
              )}
            </div>

            {/* Speech Bubble with Extra Animated Visual Guide */}
            <div className="relative flex-1 bg-[#FFFBEB] border-2 border-[#F59E0B] rounded-3xl px-4 py-3 sm:px-5 sm:py-3.5 shadow-sm flex items-center justify-between gap-3">
              {/* Speech Bubble Pointer */}
              <span
                aria-hidden="true"
                className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#FFFBEB] border-l-2 border-b-2 border-[#F59E0B] rotate-45"
              />

              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                {/* Extra Visual Mini Demo */}
                <div
                  aria-hidden="true"
                  className="w-16 h-14 rounded-2xl bg-white border border-[#FDE68A] flex items-center justify-center relative overflow-hidden shrink-0"
                >
                  {step.type === 'chop' && hintInfo.targetItem && (
                    <div className="relative flex items-center justify-center">
                      <IngredientGraphic id={hintInfo.targetItem.id} className="w-10 h-10" />
                      <motion.div
                        animate={{ x: [-14, 14, -14], rotate: [-18, 6, -18] }}
                        transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
                        className="absolute -top-1 w-8 h-3 bg-[#CBD5E0] border border-[#64748B] rounded-full shadow-xs"
                      />
                    </div>
                  )}

                  {step.type === 'gather' && hintInfo.targetItem && (
                    <motion.div
                      animate={{ y: [6, -7, 6] }}
                      transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
                      className="flex flex-col items-center"
                    >
                      <ArrowUp className="w-4 h-4 text-[#2F855A] -mb-1" />
                      <IngredientGraphic id={hintInfo.targetItem.id} className="w-9 h-9" />
                    </motion.div>
                  )}

                  {step.type === 'mix' && (
                    <motion.div
                      animate={{
                        x: [-8, 8, 8, -8, -8],
                        y: [-4, -4, 5, 5, -4],
                      }}
                      transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
                      className="text-[#E85D4A]"
                    >
                      <Hand className="w-7 h-7" />
                    </motion.div>
                  )}

                  {step.type === 'cook' && (
                    <motion.div
                      animate={{ scale: [0.9, 1.18, 0.9] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                      className={step.cookMethod === 'fridge' ? 'text-[#0284C7]' : 'text-[#E85D4A]'}
                    >
                      {step.cookMethod === 'fridge' ? (
                        <Snowflake className="w-7 h-7" />
                      ) : (
                        <Flame className="w-7 h-7" />
                      )}
                    </motion.div>
                  )}

                  {step.type === 'decorate' && hintInfo.targetItem && (
                    <motion.div
                      animate={{ scale: [0.9, 1.15, 0.9] }}
                      transition={{ repeat: Infinity, duration: 1.1 }}
                    >
                      <IngredientGraphic id={hintInfo.targetItem.id} className="w-10 h-10" />
                    </motion.div>
                  )}
                </div>

                <div className="min-w-0">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B45309] uppercase tracking-wide">
                    <Lightbulb className="w-3.5 h-3.5 fill-[#FBBF24] text-[#B45309]" />
                    Dica da Chefe Laura
                  </p>
                  <p className="font-display text-sm sm:text-base font-bold text-[#2D241E] leading-snug">
                    {hintInfo.text}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowHintBubble(false)}
                  aria-label="Fechar dica"
                  className="w-10 h-10 rounded-xl bg-white hover:bg-[#FEF3C7] border border-[#FDE68A] flex items-center justify-center text-[#92400E] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Interactive Kitchen Workbench */}
      <div className="w-full bg-white rounded-[32px] p-6 sm:p-8 shadow-sm border border-[#E7DFD3] min-h-[410px] flex flex-col items-center justify-between gap-6">
        {/* STEP TYPE: CHOP — Swipe with Animated Kid Knife ("Faquinha") */}
        {step.type === 'chop' && (
          <div className="w-full flex flex-col items-center gap-5 my-auto">
            <div
              ref={boardRef}
              onPointerDown={handleBoardPointerDown}
              onPointerMove={handleBoardPointerMove}
              onPointerUp={handleBoardPointerUp}
              onPointerCancel={handleBoardPointerUp}
              className="relative w-full max-w-2xl bg-[#E8D2B5] border-4 border-[#C8A67D] rounded-[28px] p-6 sm:p-8 shadow-inner touch-none select-none cursor-crosshair"
            >
              {/* Idle Faquinha Hint on Board before cutting */}
              {!isStepFinished && !knifePos && (
                <motion.div
                  aria-hidden="true"
                  animate={{ x: [-18, 22, -18], y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
                  className="absolute -top-6 right-8 pointer-events-none z-20 flex items-center gap-1"
                >
                  <KidKnifeGraphic />
                </motion.div>
              )}

              <div
                className={`grid gap-6 place-items-center ${
                  step.items.length === 1
                    ? 'grid-cols-1'
                    : step.items.length === 2
                      ? 'grid-cols-1 sm:grid-cols-2'
                      : 'grid-cols-1 sm:grid-cols-3'
                }`}
              >
                {step.items.map((item) => {
                  const cuts = chopCounts[item.id] ?? 0;
                  const done = cuts >= 3;
                  const itemSlashes = slashEffects.filter((s) => s.itemId === item.id);

                  return (
                    <div
                      key={item.id}
                      ref={(el) => {
                        chopItemRefs.current[item.id] = el;
                      }}
                      className={`relative w-full max-w-[196px] min-h-[180px] rounded-3xl p-4 flex flex-col items-center justify-center gap-2 transition-colors border-2 ${
                        done
                          ? 'bg-[#F0FDF4] border-[#48BB78]'
                          : 'bg-[#FFFDF9] border-[#D6B48A] shadow-sm'
                      }`}
                    >
                      {/* Soft pulsing guide ring for ingredients that still need cutting */}
                      {!done && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-1.5 rounded-[28px] border-[3px] border-[#F59E0B] animate-guide-ring"
                        />
                      )}

                      {/* Animated Slice Slash Lines */}
                      <AnimatePresence>
                        {itemSlashes.map((slash) => (
                          <motion.div
                            key={slash.uid}
                            initial={{ scaleX: 0.2, opacity: 1 }}
                            animate={{ scaleX: 1.15, opacity: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.32 }}
                            style={{ transform: `rotate(${slash.angle}deg)` }}
                            className="absolute inset-x-3 top-1/2 h-2 rounded-full bg-[#E85D4A] pointer-events-none z-20"
                          />
                        ))}
                      </AnimatePresence>

                      {/* Cut lines accumulated */}
                      {cuts > 0 && !done && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-6 top-1/2 h-0.5 bg-[#E85D4A]/45 -rotate-12 pointer-events-none"
                        />
                      )}

                      <motion.div
                        animate={
                          itemSlashes.length > 0
                            ? { scale: [1, 0.9, 1.04, 1] }
                            : done
                              ? { scale: 1 }
                              : { y: [0, -3, 0] }
                        }
                        transition={
                          itemSlashes.length > 0
                            ? { duration: 0.22 }
                            : done
                              ? { duration: 0.2 }
                              : { repeat: Infinity, duration: 2.2 }
                        }
                        className="pointer-events-none"
                      >
                        <IngredientGraphic id={item.id} chopped={done} className="w-24 h-24" />
                      </motion.div>

                      <span className="font-display text-lg font-bold text-[#2D241E] pointer-events-none">
                        {item.name}
                      </span>

                      <div className="flex items-center gap-2 mt-0.5 pointer-events-none">
                        {[1, 2, 3].map((dot) => (
                          <span
                            key={dot}
                            className={`w-3.5 h-3.5 rounded-full transition-colors ${
                              cuts >= dot ? 'bg-[#2F855A]' : 'bg-[#E2D6C5]'
                            }`}
                          />
                        ))}
                      </div>

                      <span className="text-xs font-semibold text-[#7A6B5D] pointer-events-none">
                        {done ? 'Cortadinho!' : cuts === 0 ? 'Passe a faquinha!' : `${cuts} de 3 cortes`}
                      </span>

                      {done && (
                        <span className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#2F855A] text-white flex items-center justify-center shadow pointer-events-none">
                          <Check className="w-5 h-5 stroke-[3]" />
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Active Faquinha following Laura's finger */}
              {knifePos && !isStepFinished && (
                <div
                  aria-hidden="true"
                  className="absolute pointer-events-none z-30"
                  style={{
                    left: `${knifePos.x}px`,
                    top: `${knifePos.y}px`,
                    transform: 'translate(-22%, -55%)',
                  }}
                >
                  <KidKnifeGraphic slicing={knifeSlicing} />
                </div>
              )}
            </div>

            {!isStepFinished && (
              <p className="font-display text-lg text-[#6B5D50] text-center">
                Passe o dedo com a faquinha em cima dos alimentos 3 vezes para cortar!
              </p>
            )}
          </div>
        )}

        {/* STEP TYPE: GATHER — Drag & Pour ("Arrastar e Despejar") */}
        {step.type === 'gather' && (
          <div className="w-full flex flex-col items-center gap-5 my-auto select-none">
            {/* Mixing Bowl / Pizza Tray Drop Target */}
            <div className="relative flex flex-col items-center">
              <div
                ref={bowlRef}
                className={`w-72 h-44 sm:w-80 sm:h-48 rounded-b-[120px] rounded-t-3xl border-4 shadow-inner flex flex-wrap items-center justify-center gap-2 p-4 relative overflow-hidden transition-all duration-150 ${
                  dragGather?.isOverBowl
                    ? 'border-[#2F855A] scale-[1.04] ring-4 ring-[#48BB78]/30 bg-[#F0FDF4]'
                    : 'border-[#D6C9B8] bg-[#FDFBF7]'
                }`}
              >
                {/* Soft pulsing guide inside bowl when dragging an ingredient toward it */}
                {dragGather && !dragGather.isOverBowl && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1.5 rounded-b-[112px] rounded-t-2xl border-[3px] border-dashed border-[#2F855A] animate-guide-ring z-20"
                  />
                )}

                {/* Rising mixture fill inside bowl */}
                <div
                  className="absolute inset-x-0 bottom-0 transition-all duration-300 opacity-55"
                  style={{
                    height: `${Math.round((gatheredIds.length / step.items.length) * 72)}%`,
                    backgroundColor: step.bowlColor || '#FDE68A',
                  }}
                />

                {/* Pouring splash/crumbs burst inside bowl */}
                <AnimatePresence>
                  {pourBurst && (
                    <motion.div
                      key={pourBurst.uid}
                      initial={{ y: -48, scale: 0.7, opacity: 1 }}
                      animate={{ y: 14, scale: 1.15, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.48 }}
                      className="absolute top-3 inset-x-0 flex justify-center gap-2 pointer-events-none z-20"
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full"
                        style={{
                          backgroundColor: pourBurst.liquid ? '#60A5FA' : '#F59E0B',
                        }}
                      />
                      <span
                        className="w-4 h-4 rounded-full"
                        style={{
                          backgroundColor: pourBurst.liquid ? '#93C5FD' : '#FBBF24',
                        }}
                      />
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: pourBurst.liquid ? '#60A5FA' : '#F59E0B',
                        }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {gatheredIds.map((gid) => (
                    <motion.div
                      key={gid}
                      initial={{ y: -40, scale: 0.6, opacity: 0 }}
                      animate={{ y: 0, scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                      className="relative z-10"
                    >
                      <IngredientGraphic id={gid} chopped className="w-14 h-14" />
                    </motion.div>
                  ))}
                </AnimatePresence>

                {dragGather?.isOverBowl ? (
                  <span className="relative z-20 font-display text-lg font-bold text-[#2F855A] bg-white/85 px-4 py-1 rounded-2xl shadow-sm">
                    Solte para despejar!
                  </span>
                ) : (
                  gatheredIds.length === 0 && (
                    <span className="font-display text-base text-[#9A8B7A] relative z-10">
                      {step.vesselLabel || 'Tigela'}
                    </span>
                  )
                )}
              </div>

              {/* Upward drag arrow cue */}
              {!isStepFinished && (
                <div className="h-7 flex items-center justify-center mt-2">
                  {gatherHint ? (
                    <motion.span
                      initial={{ scale: 0.9 }}
                      animate={{ scale: [0.96, 1.05, 1] }}
                      className="font-display text-sm font-bold text-[#E85D4A] flex items-center gap-1"
                    >
                      <ArrowUp className="w-4 h-4" />
                      Arraste até dentro da {step.vesselLabel?.toLowerCase() || 'tigela'} para despejar!
                    </motion.span>
                  ) : (
                    <span className="font-display text-sm text-[#7A6B5D] flex items-center gap-1.5">
                      <ArrowUp className="w-4 h-4 text-[#2F855A]" />
                      Arraste os ingredientes até a {step.vesselLabel?.toLowerCase() || 'tigela'} para despejar!
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Draggable Ingredient Cards */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              {step.items.map((item) => {
                const added = gatheredIds.includes(item.id);
                const beingDragged = dragGather?.id === item.id;
                return (
                  <div
                    key={item.id}
                    role="button"
                    aria-disabled={added}
                    onPointerDown={(e) => handleStartDragGather(e, item)}
                    className={`relative min-w-[126px] min-h-[136px] px-4 py-3 rounded-3xl border-2 flex flex-col items-center justify-center gap-1.5 transition-all touch-none select-none ${
                      added
                        ? 'bg-[#F3EFE8] border-[#E2D8CA] opacity-55 cursor-default'
                        : beingDragged
                          ? 'bg-[#FAF3E8] border-dashed border-[#C8A67D] opacity-35 scale-95'
                          : 'bg-[#FFFDF9] hover:bg-[#FAF3E8] border-[#D6C3A8] shadow-sm cursor-grab active:cursor-grabbing'
                    }`}
                  >
                    {/* Soft pulsing guide around ingredients waiting to be dragged */}
                    {!added && !dragGather && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-1.5 rounded-[28px] border-[3px] border-[#F59E0B] animate-guide-ring"
                      />
                    )}

                    <IngredientGraphic id={item.id} className="w-16 h-16 pointer-events-none" />
                    <span className="font-display text-base font-bold text-[#2D241E] whitespace-nowrap pointer-events-none">
                      {item.name}
                    </span>
                    {added && (
                      <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#2F855A] text-white flex items-center justify-center pointer-events-none">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Floating Dragged Ingredient with Pour-Tilt Animation */}
            {dragGather && (
              <div
                aria-hidden="true"
                className="fixed z-50 pointer-events-none flex flex-col items-center"
                style={{
                  left: `${dragGather.x}px`,
                  top: `${dragGather.y}px`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div
                  className={`transition-transform duration-150 ${
                    dragGather.isOverBowl ? '-rotate-45 scale-115' : 'scale-110 -rotate-6'
                  }`}
                >
                  <IngredientGraphic id={dragGather.id} className="w-24 h-24 drop-shadow-lg" />
                </div>

                {/* Falling droplets/particles while tilted over the bowl */}
                {dragGather.isOverBowl && (
                  <div className="flex gap-2 -mt-2">
                    <motion.span
                      animate={{ y: [0, 26], opacity: [1, 0] }}
                      transition={{ repeat: Infinity, duration: 0.45 }}
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: dragGather.liquid ? '#60A5FA' : '#F59E0B' }}
                    />
                    <motion.span
                      animate={{ y: [0, 32], opacity: [1, 0] }}
                      transition={{ repeat: Infinity, duration: 0.45, delay: 0.15 }}
                      className="w-3.5 h-3.5 rounded-full"
                      style={{ backgroundColor: dragGather.liquid ? '#93C5FD' : '#FBBF24' }}
                    />
                    <motion.span
                      animate={{ y: [0, 24], opacity: [1, 0] }}
                      transition={{ repeat: Infinity, duration: 0.45, delay: 0.28 }}
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: dragGather.liquid ? '#60A5FA' : '#F59E0B' }}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* STEP TYPE: MIX — Swipe/Circle Finger Inside Bowl Until Mixed */}
        {step.type === 'mix' && (
          <div className="w-full flex flex-col items-center gap-6 my-auto select-none">
            {/* Large Tablet-Friendly Interactive Stirring Bowl */}
            <div className="relative flex items-center justify-center">
              {!isStepFinished && !isStirring && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 rounded-b-[142px] rounded-t-[30px] border-[3px] border-[#F59E0B] animate-guide-ring"
                />
              )}
              <div
                ref={mixBowlRef}
                onPointerDown={handleMixPointerDown}
                onPointerMove={handleMixPointerMove}
                onPointerUp={handleMixPointerUp}
                onPointerCancel={handleMixPointerUp}
                className={`relative w-80 h-60 sm:w-96 sm:h-64 rounded-b-[135px] rounded-t-3xl border-4 bg-[#FDFBF7] shadow-inner flex items-center justify-center cursor-grab active:cursor-grabbing overflow-hidden touch-none transition-colors ${
                  isStirring ? 'border-[#2F855A] ring-4 ring-[#48BB78]/20' : 'border-[#D6C9B8]'
                }`}
              >
              {/* Blended batter fill */}
              <div
                className="absolute inset-x-2 bottom-2 top-8 rounded-b-[120px] rounded-t-2xl transition-all duration-300"
                style={{
                  backgroundColor: step.mixedColor || '#FDE68A',
                  opacity: 0.45 + (mixProgress / 100) * 0.55,
                }}
              />

              {/* Swirling ingredients */}
              <div
                className="relative z-10 flex items-center justify-center transition-transform duration-150 pointer-events-none"
                style={{ transform: `rotate(${spoonAngle * 0.6}deg)` }}
              >
                {step.items.map((item, idx) => (
                  <div
                    key={item.id}
                    style={{
                      transform: `translate(${Math.cos(idx * 2.1) * 38}px, ${
                        Math.sin(idx * 2.1) * 20
                      }px) scale(${Math.max(0.65, 1 - mixProgress / 240)})`,
                      opacity: Math.max(0.2, 1 - mixProgress / 120),
                    }}
                  >
                    <IngredientGraphic id={item.id} chopped className="w-12 h-12" />
                  </div>
                ))}
              </div>

              {/* Batter swirl ripples */}
              <AnimatePresence>
                {swirlRipples.map((r) => (
                  <motion.div
                    key={r.uid}
                    initial={{ scale: 0.3, opacity: 0.7 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    style={{
                      transform: `translate(${r.x}px, ${r.y}px)`,
                    }}
                    className="absolute w-14 h-9 rounded-full border-2 border-white/75 pointer-events-none z-10"
                  />
                ))}
              </AnimatePresence>

              {/* Interactive Wooden Spoon Following Finger */}
              <div
                className="absolute z-20 pointer-events-none transition-transform duration-75"
                style={{
                  transform: `translate(${spoonOffset.x}px, ${spoonOffset.y - 18}px) rotate(${spoonAngle}deg)`,
                }}
              >
                <div className="flex flex-col items-center">
                  <div className="w-5 h-28 bg-[#B7791F] rounded-t-full border-2 border-[#744210] shadow" />
                  <div className="w-11 h-14 -mt-2 bg-[#D69E2E] rounded-full border-2 border-[#744210] shadow" />
                </div>
              </div>

              {/* Animated Finger Swipe Guide when starting */}
              {mixProgress < 12 && !isStirring && (
                <motion.div
                  aria-hidden="true"
                  animate={{
                    x: [-38, 38, 0, -38],
                    y: [-6, 10, -14, -6],
                  }}
                  transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
                  className="absolute z-30 pointer-events-none bg-white/90 rounded-full p-2.5 shadow-md border border-[#E7DFD3] flex items-center gap-1.5"
                >
                  <Hand className="w-6 h-6 text-[#E85D4A]" />
                  <span className="font-display text-xs font-bold text-[#2D241E] pr-1">
                    Passe o dedo!
                  </span>
                </motion.div>
              )}
              </div>
            </div>

            {/* Progress Bar + Multi-stage Mixing Feedback */}
            <div className="w-full max-w-sm flex flex-col items-center gap-3">
              <div className="w-full flex items-center justify-between text-sm font-bold text-[#6B5D50]">
                <span>
                  {mixProgress < 35
                    ? 'Passe o dedo na tigela para misturar...'
                    : mixProgress < 75
                      ? 'Continue mexendo! Está ficando ótimo...'
                      : mixProgress < 100
                        ? 'Quase lisinha!'
                        : 'Mistura perfeita!'}
                </span>
                <span className="tabular-nums">{mixProgress}%</span>
              </div>
              <div className="w-full h-6 bg-[#EFE6D8] rounded-full overflow-hidden border border-[#DFD2C0]">
                <div
                  className="h-full bg-[#2F855A] transition-all duration-150 rounded-full"
                  style={{ width: `${mixProgress}%` }}
                />
              </div>
              {!isStepFinished && (
                <p className="font-display text-base text-[#6B5D50] text-center">
                  Passe o dedo de um lado para o outro dentro da tigela até completar 100%!
                </p>
              )}
            </div>
          </div>
        )}

        {/* STEP TYPE: COOK (OVEN, FRIDGE OR PAN) */}
        {step.type === 'cook' && (
          <div className="w-full flex flex-col items-center gap-5 my-auto">
            {step.cookMethod === 'oven' ? (
              <motion.div
                animate={
                  cookState === 'cooking' && cookProgress >= 70
                    ? { rotate: [-0.8, 0.8, -0.8] }
                    : cookState === 'done'
                      ? { scale: [1, 1.05, 1] }
                      : { rotate: 0, scale: 1 }
                }
                transition={
                  cookState === 'cooking' && cookProgress >= 70
                    ? { repeat: Infinity, duration: 0.25 }
                    : { duration: 0.45 }
                }
                className={`relative w-80 h-56 bg-[#4A5568] rounded-3xl border-4 p-5 flex flex-col items-center justify-between shadow-md transition-colors ${
                  cookState === 'done'
                    ? 'border-[#2F855A] ring-4 ring-[#48BB78]/30'
                    : 'border-[#2D3748]'
                }`}
              >
                {(cookState === 'cooking' || cookState === 'done') && (
                  <div className="absolute -top-8 flex gap-6 pointer-events-none">
                    <span className="w-4 h-4 rounded-full bg-[#CBD5E0] animate-steam-1" />
                    <span className="w-5 h-5 rounded-full bg-[#CBD5E0] animate-steam-2" />
                    <span className="w-4 h-4 rounded-full bg-[#CBD5E0] animate-steam-3" />
                  </div>
                )}

                <div className="w-full flex items-center justify-between px-2">
                  <div className="flex gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#CBD5E0]" />
                    <span className="w-4 h-4 rounded-full bg-[#CBD5E0]" />
                  </div>
                  <span
                    className={`w-4 h-4 rounded-full transition-colors ${
                      cookState === 'cooking'
                        ? 'bg-[#F6AD55] animate-pulse'
                        : cookState === 'done'
                          ? 'bg-[#48BB78]'
                          : 'bg-[#718096]'
                    }`}
                  />
                </div>

                <div
                  className={`w-full h-36 rounded-2xl border-4 border-[#2D3748] flex items-center justify-center relative overflow-hidden transition-colors duration-500 ${
                    cookState === 'cooking'
                      ? 'bg-[#FBD38D]'
                      : cookState === 'done'
                        ? 'bg-[#FEF3C7]'
                        : 'bg-[#2D3748]'
                  }`}
                >
                  <motion.div
                    animate={
                      cookState === 'cooking'
                        ? { scale: [0.92, 1.04] }
                        : cookState === 'done'
                          ? { scale: 1.08 }
                          : { scale: 0.92 }
                    }
                    transition={{ duration: 1.2 }}
                    className="flex flex-col items-center"
                  >
                    <DishArtwork recipe={recipe} className="w-36 h-28" />
                  </motion.div>
                </div>
              </motion.div>
            ) : step.cookMethod === 'fridge' ? (
              <motion.div
                animate={cookState === 'done' ? { scale: [1, 1.05, 1] } : { scale: 1 }}
                transition={{ duration: 0.45 }}
                className={`relative w-72 h-56 bg-[#E0F2FE] rounded-3xl border-4 p-5 flex flex-col items-center justify-between shadow-md transition-colors ${
                  cookState === 'done'
                    ? 'border-[#2F855A] ring-4 ring-[#48BB78]/30'
                    : 'border-[#7DD3FC]'
                }`}
              >
                <div className="w-full flex items-center justify-between text-[#0284C7]">
                  <Snowflake className="w-6 h-6" />
                  <span className="font-display text-sm font-bold">Geladeira</span>
                  <Snowflake className="w-6 h-6" />
                </div>

                <div
                  className={`w-full h-36 rounded-2xl border-2 border-[#BAE6FD] flex items-center justify-center relative overflow-hidden transition-colors duration-500 ${
                    cookState === 'cooking'
                      ? 'bg-[#BAE6FD]'
                      : cookState === 'done'
                        ? 'bg-[#E0F2FE]'
                        : 'bg-[#F0F9FF]'
                  }`}
                >
                  <motion.div
                    animate={
                      cookState === 'cooking'
                        ? { scale: [0.96, 1.03, 0.96] }
                        : { scale: 1 }
                    }
                    transition={{ repeat: Infinity, duration: 1.4 }}
                  >
                    <DishArtwork recipe={recipe} className="w-36 h-28" />
                  </motion.div>
                </div>
              </motion.div>
            ) : (
              /* Frying Pan / Pot */
              <div className="relative flex flex-col items-center pt-5">
                {(cookState === 'cooking' || cookState === 'done') && (
                  <div className="absolute -top-4 flex gap-5 pointer-events-none">
                    <span className="w-4 h-4 rounded-full bg-[#E2E8F0] animate-steam-1" />
                    <span className="w-5 h-5 rounded-full bg-[#E2E8F0] animate-steam-2" />
                    <span className="w-4 h-4 rounded-full bg-[#E2E8F0] animate-steam-3" />
                  </div>
                )}

                <motion.div
                  animate={
                    cookState === 'cooking' && cookProgress >= 70
                      ? { y: [0, -2, 0] }
                      : cookState === 'done'
                        ? { scale: [1, 1.05, 1] }
                        : { y: 0, scale: 1 }
                  }
                  transition={
                    cookState === 'cooking' && cookProgress >= 70
                      ? { repeat: Infinity, duration: 0.25 }
                      : { duration: 0.45 }
                  }
                  className="flex items-center"
                >
                  <div
                    className={`w-64 h-24 rounded-b-3xl rounded-t-lg bg-[#2D3748] border-4 flex items-center justify-center relative shadow-md overflow-hidden transition-colors ${
                      cookState === 'done'
                        ? 'border-[#2F855A] ring-4 ring-[#48BB78]/30'
                        : 'border-[#1A202C]'
                    }`}
                  >
                    <DishArtwork recipe={recipe} className="w-32 h-24" />
                  </div>
                  <div className="w-20 h-5 bg-[#4A5568] rounded-r-full border-2 border-[#1A202C] -ml-1" />
                </motion.div>

                <div className="h-9 flex items-center justify-center gap-2 mt-2">
                  {cookState === 'cooking' && (
                    <motion.div
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ repeat: Infinity, duration: 0.4 }}
                      className="flex gap-2 text-[#ED8936]"
                    >
                      <Flame className="w-7 h-7 fill-[#F6AD55]" />
                      <Flame className="w-8 h-8 fill-[#ED8936]" />
                      <Flame className="w-7 h-7 fill-[#F6AD55]" />
                    </motion.div>
                  )}
                </div>
              </div>
            )}

            {/* Cook Start Button OR Animated Countdown Timer */}
            {cookState === 'idle' ? (
              <div className="relative inline-flex">
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-1.5 rounded-[22px] border-[3px] animate-guide-ring ${
                    step.cookMethod === 'fridge' ? 'border-[#0284C7]' : 'border-[#F59E0B]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => {
                    playPop(soundEnabled);
                    playTimerTick(soundEnabled, false);
                    setCookState('cooking');
                  }}
                  className={`relative px-10 py-4 rounded-2xl text-white font-display text-2xl font-bold shadow-sm transition-transform active:scale-95 flex items-center gap-3 cursor-pointer ${
                    step.cookMethod === 'fridge'
                      ? 'bg-[#0284C7] hover:bg-[#0369A1]'
                      : 'bg-[#E85D4A] hover:bg-[#D64937]'
                  }`}
                >
                  {step.cookMethod === 'fridge' ? (
                    <Snowflake className="w-7 h-7" />
                  ) : (
                    <Flame className="w-7 h-7" />
                  )}
                  {step.cookMethod === 'oven'
                    ? 'Ligar Forno!'
                    : step.cookMethod === 'fridge'
                      ? 'Colocar na Geladeira!'
                      : 'Cozinhar Agora!'}
                </button>
              </div>
            ) : (
              <CookingTimer
                cookMethod={step.cookMethod}
                cookState={cookState}
                progress={cookProgress}
                totalSeconds={5}
              />
            )}
          </div>
        )}

        {/* STEP TYPE: DECORATE */}
        {step.type === 'decorate' && (
          <div className="w-full flex flex-col items-center gap-6 my-auto">
            {/* Ceramic Plate with Dish + Placed Toppings */}
            <div className="relative w-72 h-56 rounded-[36px] bg-[#FAF7F2] border-4 border-[#E2D8CA] shadow-inner flex items-center justify-center overflow-hidden">
              <DishArtwork recipe={recipe} className="w-56 h-44" />

              {/* Placed Toppings Overlay */}
              {placedToppings.map((top) => (
                <motion.div
                  key={top.uid}
                  initial={{ scale: 0, y: -24 }}
                  animate={{ scale: 1, y: 0, rotate: top.rotate }}
                  transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                  className="absolute pointer-events-none"
                  style={{ left: `${top.x}%`, top: `${top.y}%`, transform: 'translate(-50%, -50%)' }}
                >
                  <IngredientGraphic id={top.id} chopped className="w-14 h-14" />
                </motion.div>
              ))}
            </div>

            {/* Topping Selection Trays */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              {step.items.map((item) => (
                <motion.button
                  key={item.id}
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleAddTopping(item.id)}
                  className="relative min-w-[140px] px-5 py-3 rounded-3xl bg-[#FFFDF9] hover:bg-[#FAF3E8] border-2 border-[#D6C3A8] shadow-sm flex items-center gap-3 cursor-pointer touch-manipulation"
                >
                  {!isStepFinished && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1.5 rounded-[28px] border-[3px] border-[#F59E0B] animate-guide-ring"
                    />
                  )}
                  <IngredientGraphic id={item.id} className="w-12 h-12" />
                  <span className="font-display text-lg font-bold text-[#2D241E] whitespace-nowrap">
                    + {item.name}
                  </span>
                </motion.button>
              ))}
            </div>

            {!isStepFinished && (
              <p className="font-display text-base text-[#6B5D50]">
                Toque nos enfeites para decorar seu prato!
              </p>
            )}
          </div>
        )}

        {/* Step Complete Continue Button */}
        <div className="h-16 flex items-center justify-center">
          <AnimatePresence>
            {isStepFinished && (
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                className="relative inline-flex"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1.5 rounded-[22px] border-[3px] border-[#48BB78] animate-guide-ring"
                />
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    playPop(soundEnabled);
                    onStepComplete();
                  }}
                  className="relative px-10 py-4 rounded-2xl bg-[#2F855A] hover:bg-[#276749] text-white font-display text-2xl font-bold shadow-md flex items-center gap-3 cursor-pointer"
                >
                  {stepIndex + 1 === totalSteps ? (
                    <>
                      <Utensils className="w-6 h-6" />
                      Pronto! Servir!
                    </>
                  ) : (
                    <>
                      Próximo Passo
                      <ArrowRight className="w-6 h-6" />
                    </>
                  )}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Step Progress Trail */}
      <div className="flex items-center gap-3 flex-wrap justify-center">
        {recipe.steps.map((s, idx) => {
          const completed = idx < stepIndex;
          const active = idx === stepIndex;
          return (
            <div key={s.id} className="flex items-center gap-3">
              <div
                className={`px-3.5 py-1.5 rounded-xl font-display text-sm font-semibold flex items-center gap-1.5 transition-colors ${
                  active
                    ? 'bg-[#2D241E] text-white'
                    : completed
                      ? 'bg-[#2F855A] text-white'
                      : 'bg-[#EFE6D8] text-[#7A6B5D]'
                }`}
              >
                {completed ? <Check className="w-4 h-4" /> : <span>{idx + 1}.</span>}
                <span className="whitespace-nowrap">{s.shortLabel}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
