import { useEffect, useId, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MOTION_CONFIG } from '@/config/motion';
import { useInViewMotion } from '@/hooks/useMotionControl';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export type CharacterPose =
  | 'waving'
  | 'reading-newspaper'
  | 'holding-coffee'
  | 'writing-notebook'
  | 'beside-laptop'
  | 'arranging-flowers'
  | 'holding-camera'
  | 'turning-pages'
  | 'holding-paper-plane';

export interface CharacterProps {
  pose?: CharacterPose;
  animateBlink?: boolean;
  animateWave?: boolean;
  animateHeadTilt?: boolean;
  animatePageTurn?: boolean;
  lookAtCursor?: boolean;
  title?: string;
  className?: string;
}

export function Character({
  pose = 'waving',
  animateBlink = true,
  animateWave = true,
  animateHeadTilt = true,
  animatePageTurn = true,
  lookAtCursor = false,
  title,
  className = '',
}: CharacterProps) {
  const uid = useId().replace(/:/g, '');
  const washFilterId = `char-wash-${uid}`;
  const svgRef = useRef<SVGSVGElement>(null);
  const isMotionActive = useInViewMotion(svgRef);
  const hasFinePointer = useMediaQuery('(pointer: fine)');

  const [isBlinking, setIsBlinking] = useState(false);
  const [waveTick, setWaveTick] = useState(0);
  const [headAngle, setHeadAngle] = useState(0);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });

  // Random blinking every 4–6s (pauses off-screen, hidden tab, or reduced motion)
  useEffect(() => {
    if (!animateBlink || !isMotionActive) {
      setIsBlinking(false);
      return;
    }

    let blinkTimer = 0;
    let openTimer = 0;
    let active = true;

    const scheduleNextBlink = () => {
      const { blinkMinMs, blinkMaxMs, blinkDurationMs } =
        MOTION_CONFIG.character;
      const delay =
        blinkMinMs + Math.random() * (blinkMaxMs - blinkMinMs);

      blinkTimer = window.setTimeout(() => {
        if (!active) return;
        setIsBlinking(true);
        openTimer = window.setTimeout(() => {
          if (!active) return;
          setIsBlinking(false);
          scheduleNextBlink();
        }, blinkDurationMs);
      }, delay);
    };

    scheduleNextBlink();
    return () => {
      active = false;
      window.clearTimeout(blinkTimer);
      window.clearTimeout(openTimer);
    };
  }, [animateBlink, isMotionActive]);

  // Occasional wave: once shortly after load, then every ~12s
  useEffect(() => {
    if (pose !== 'waving' || !animateWave || !isMotionActive) {
      return;
    }

    const initialTimer = window.setTimeout(() => {
      setWaveTick((t) => t + 1);
    }, MOTION_CONFIG.character.waveInitialDelayMs);

    const intervalTimer = window.setInterval(() => {
      setWaveTick((t) => t + 1);
    }, MOTION_CONFIG.character.waveIntervalMs);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(intervalTimer);
    };
  }, [pose, animateWave, isMotionActive]);

  // Gentle periodic head tilt
  useEffect(() => {
    if (!animateHeadTilt || !isMotionActive) {
      setHeadAngle(0);
      return;
    }

    const angles = [-2.2, 1.4, 0, -1.6, 0];
    let idx = 0;
    const timer = window.setInterval(() => {
      idx = (idx + 1) % angles.length;
      setHeadAngle(angles[idx]);
    }, MOTION_CONFIG.character.headTiltIntervalMs);

    return () => window.clearInterval(timer);
  }, [animateHeadTilt, isMotionActive]);

  // Subtle cursor eye-tracking on Front Page (desktop fine pointer only)
  useEffect(() => {
    if (!lookAtCursor || !isMotionActive || !hasFinePointer) {
      setEyeOffset({ x: 0, y: 0 });
      return;
    }

    let rafId = 0;
    let lastClientX = 0;
    let lastClientY = 0;

    const updateFromPointer = () => {
      rafId = 0;
      const el = svgRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width * 0.5;
      const centerY = rect.top + rect.height * 0.32;
      const dx = lastClientX - centerX;
      const dy = lastClientY - centerY;
      const dist = Math.hypot(dx, dy) || 1;
      const max = MOTION_CONFIG.character.eyeTrackMaxPx;
      const scale = Math.min(1, dist / 240);

      setEyeOffset({
        x: (dx / dist) * max * scale,
        y: (dy / dist) * max * scale,
      });
    };

    const handleMouseMove = (event: MouseEvent) => {
      lastClientX = event.clientX;
      lastClientY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromPointer);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [lookAtCursor, isMotionActive, hasFinePointer]);

  const pageTurnClass =
    animatePageTurn && isMotionActive && pose === 'turning-pages'
      ? 'illu-page-turn'
      : '';

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 260 280"
      fill="none"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`text-ink select-none ${className}`}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <filter id={washFilterId} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" />
        </filter>
      </defs>

      {/* Subtle watercolor backdrop halo & ground shadow */}
      <g data-part="backdrop" filter={`url(#${washFilterId})`}>
        <ellipse
          cx="130"
          cy="132"
          rx="74"
          ry="84"
          fill="var(--color-accent-soft, #9DB09A)"
          fillOpacity="0.14"
        />
        <ellipse
          cx="126"
          cy="144"
          rx="58"
          ry="68"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.1"
        />
        <ellipse
          cx="130"
          cy="248"
          rx="62"
          ry="10"
          fill="var(--color-paper-tint, #E6D8BC)"
          fillOpacity="0.55"
        />
      </g>

      {/* LAYER 1: Back hair */}
      <g data-part="hair-back">
        <path
          d="M92 78 C82 112, 82 156, 89 190 C99 196, 114 194, 122 184 L138 184 C146 194, 161 196, 171 190 C178 156, 178 112, 168 78 C158 50, 102 50, 92 78 Z"
          fill="#3E2920"
          fillOpacity="0.92"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M93 114 C89 138, 91 164, 96 184 M167 114 C171 138, 169 164, 164 184"
          stroke="#271812"
          strokeOpacity="0.55"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </g>

      {/* LAYER 2: Torso */}
      <g data-part="torso">
        <path
          d="M122 114 L122 128 C126 132, 134 132, 138 128 L138 114"
          fill="#F5DFCF"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M100 210 L93 244 C112 248, 148 248, 167 244 L160 210 Z"
          fill="var(--color-accent, #5F7B5E)"
          fillOpacity="0.34"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M118 214 L116 244 M142 214 L144 244"
          stroke="currentColor"
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M106 128 C118 122, 142 122, 154 128 L156 210 L104 210 Z"
          fill="var(--color-accent-soft, #9DB09A)"
          fillOpacity="0.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M118 125 L100 132 C94 148, 94 186, 96 214 L126 214 L128 158 L118 125 Z"
          fill="var(--color-paper-alt, #F3EAD3)"
          fillOpacity="0.96"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M142 125 L160 132 C166 148, 166 186, 164 214 L134 214 L132 158 L142 125 Z"
          fill="var(--color-paper-alt, #F3EAD3)"
          fillOpacity="0.96"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M128 158 L128 214 M132 158 L132 214"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="130" cy="170" r="2.2" fill="var(--color-accent-warm, #7A5A3C)" />
        <circle cx="130" cy="186" r="2.2" fill="var(--color-accent-warm, #7A5A3C)" />
        <circle cx="130" cy="202" r="2.2" fill="var(--color-accent-warm, #7A5A3C)" />
        <path
          d="M141 182 L156 182 L156 196 C156 200, 141 200, 141 196 Z"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.48"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M100 208 L122 208 M138 208 L160 208"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {pose === 'holding-camera' ? (
          <path
            d="M116 126 C118 140, 121 146, 123 150 M144 126 C142 140, 139 146, 137 150"
            stroke="var(--color-accent-warm, #7A5A3C)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        ) : null}
      </g>

      {/* LAYER 3: Head with gentle transform tilt */}
      <motion.g
        data-part="head"
        style={{ transformOrigin: '130px 115px' }}
        animate={{ rotate: headAngle }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      >
        <path
          d="M103 87 C98 87, 98 97, 104 97"
          fill="#F5DFCF"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M157 87 C162 87, 162 97, 156 97"
          fill="#F5DFCF"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M104 78 C104 59, 156 59, 156 78 C157 102, 145 117, 130 118 C115 117, 103 102, 104 78 Z"
          fill="#F7E3D4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <ellipse
          cx="113"
          cy="97"
          rx="5.5"
          ry="3"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.45"
        />
        <ellipse
          cx="147"
          cy="97"
          rx="5.5"
          ry="3"
          fill="var(--color-accent-rose, #D9A5A6)"
          fillOpacity="0.45"
        />
        <path
          d="M130 89 C129 93, 129 95, 131.5 96"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* LAYER 4: Eyes (random blink + optional cursor tracking) */}
        <motion.g
          data-part="eyes"
          style={{ transformOrigin: '130px 86px' }}
          animate={{
            scaleY: isBlinking ? 0.08 : 1,
            x: eyeOffset.x,
            y: eyeOffset.y,
          }}
          transition={{ duration: 0.08 }}
        >
          <ellipse cx="118.5" cy="86" rx="3.4" ry="4" fill="#1F1D1A" />
          <ellipse cx="141.5" cy="86" rx="3.4" ry="4" fill="#1F1D1A" />
          <circle cx="119.7" cy="84.6" r="1.2" fill="#FBF6EA" />
          <circle cx="142.7" cy="84.6" r="1.2" fill="#FBF6EA" />
          <path
            d="M114 83.5 C117 81.5, 120.5 81.5, 123 83.5 M137 83.5 C139.5 81.5, 143 81.5, 146 83.5"
            stroke="#1F1D1A"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </motion.g>

        {/* LAYER 5: Brows */}
        <g data-part="brows">
          <path
            d="M113 76.5 Q118.5 73.5 123.5 76"
            stroke="#2C1D16"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M136.5 76 Q141.5 73.5 147 76.5"
            stroke="#2C1D16"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>

        {/* LAYER 6: Mouth */}
        <g data-part="mouth">
          <path
            d="M123.5 103.5 Q130 108.5 136.5 103.5"
            stroke="#2C1D16"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>

        {/* LAYER 7: Front hair & dusty-rose hair clip */}
        <g data-part="hair-front">
          <path
            d="M101 82 C100 60, 114 48, 130 49 C146 48, 160 60, 159 82 C154 70, 142 63, 131 64 C122 65, 112 71, 101 82 Z"
            fill="#3E2920"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M104 77 C101 90, 102 103, 106 112 M156 77 C159 90, 158 103, 154 112"
            stroke="#3E2920"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <rect
            x="144"
            y="61"
            width="10"
            height="4.2"
            rx="2"
            transform="rotate(18 149 63)"
            fill="var(--color-accent-rose, #D9A5A6)"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </g>
      </motion.g>

      {/* LAYER 8, 9, 10: Pose-specific Arms, Hands & Props */}
      {pose === 'waving' ? (
        <>
          <g data-part="arms">
            <path
              d="M100 135 C86 154, 88 176, 98 189 L106 184 C99 174, 98 157, 106 144"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <motion.g
              key={waveTick}
              style={{ transformOrigin: '160px 132px' }}
              initial={false}
              animate={
                waveTick > 0 && isMotionActive
                  ? { rotate: [0, -12, 8, -9, 0] }
                  : { rotate: 0 }
              }
              transition={{ duration: 1.25, ease: 'easeInOut' }}
            >
              <path
                d="M160 135 C178 128, 190 112, 193 95 L182 91 C178 105, 170 117, 155 125"
                fill="var(--color-paper-alt, #F3EAD3)"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <g data-part="hands">
                <path
                  d="M183 91 C182 81, 186 76, 190 77 C192 77, 192 83, 191 86 C193 78, 197 77, 199 80 C200 83, 196 89, 194 94 Z"
                  fill="#F7E3D4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </g>
            </motion.g>
          </g>
          <g data-part="hands">
            <circle
              cx="102"
              cy="190"
              r="6"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </g>
          <g data-part="props">
            <rect
              x="76"
              y="179"
              width="25"
              height="31"
              rx="2"
              transform="rotate(-8 88 194)"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.65"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M81 187 L94 185 M82 193 L95 191"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </g>
        </>
      ) : null}

      {pose === 'holding-paper-plane' ? (
        <>
          <g data-part="arms">
            <path
              d="M100 135 C86 154, 89 175, 102 188 L109 181 C100 171, 98 156, 106 144"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M160 135 C177 137, 189 125, 194 111 L184 106 C179 117, 170 126, 155 127"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </g>
          <g data-part="hands">
            <circle
              cx="105"
              cy="187"
              r="6"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <circle
              cx="191"
              cy="106"
              r="6"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </g>
          <g data-part="props">
            {/* Hand-folded paper plane ready to launch */}
            <path
              d="M180 96 L228 74 L208 112 L198 100 Z"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M198 100 L228 74"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M168 110 Q176 106 182 103"
              stroke="currentColor"
              strokeOpacity="0.5"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              strokeLinecap="round"
            />
          </g>
        </>
      ) : null}

      {pose === 'reading-newspaper' ? (
        <>
          <g data-part="arms">
            <path
              d="M99 135 C85 154, 88 172, 102 174 L106 164 C98 162, 97 151, 105 142"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M161 135 C175 154, 172 172, 158 174 L154 164 C162 162, 163 151, 155 142"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </g>
          <g data-part="props">
            <path
              d="M84 146 L130 154 L176 146 L181 200 L130 208 L79 200 Z"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M130 154 L130 208"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M92 156 L122 161 M138 161 L168 156"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <rect
              x="92"
              y="167"
              width="28"
              height="13"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.35"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M92 187 L122 191 M92 193 L120 197 M138 169 L167 165 M138 176 L168 172 M138 183 L166 179 M138 190 L165 186"
              stroke="currentColor"
              strokeOpacity="0.65"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </g>
          <g data-part="hands">
            <ellipse
              cx="84"
              cy="172"
              rx="6"
              ry="5"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <ellipse
              cx="176"
              cy="172"
              rx="6"
              ry="5"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </g>
        </>
      ) : null}

      {pose === 'holding-coffee' ? (
        <>
          <g data-part="arms">
            <path
              d="M99 135 C86 154, 92 175, 114 176 L116 165 C102 164, 98 153, 105 142"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M161 135 C174 154, 168 175, 146 176 L144 165 C158 164, 162 153, 155 142"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </g>
          <g data-part="props">
            <path
              d="M117 156 L143 156 L141 180 C140 185, 120 185, 119 180 Z"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.55"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M143 161 C150 161, 150 173, 142 173"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <g className={isMotionActive ? 'illu-steam' : ''}>
              <path
                d="M124 148 C121 142, 127 137, 124 131 M134 147 C137 141, 131 136, 135 130"
                stroke="currentColor"
                strokeOpacity="0.55"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </g>
          </g>
          <g data-part="hands">
            <ellipse
              cx="116"
              cy="171"
              rx="6"
              ry="5"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <ellipse
              cx="144"
              cy="171"
              rx="6"
              ry="5"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </g>
        </>
      ) : null}

      {pose === 'writing-notebook' ? (
        <>
          <g data-part="arms">
            <path
              d="M99 135 C86 155, 88 176, 104 182 L109 171 C99 167, 98 154, 105 142"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M161 135 C175 153, 169 175, 148 178 L145 167 C158 165, 161 153, 155 142"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </g>
          <g data-part="props">
            <path
              d="M92 170 L130 175 L164 166 L160 206 L126 214 L88 208 Z"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M130 175 L126 214" stroke="currentColor" strokeWidth="1.3" />
            <path
              d="M97 182 L122 185 M96 189 L121 192 M95 196 L120 199 M135 182 L156 177 M134 189 L155 184"
              stroke="currentColor"
              strokeOpacity="0.5"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            <path
              d="M138 184 L158 158"
              stroke="var(--color-accent-warm, #7A5A3C)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M138 184 L134 189"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
          <g data-part="hands">
            <ellipse
              cx="102"
              cy="183"
              rx="6"
              ry="4.8"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <ellipse
              cx="148"
              cy="171"
              rx="6"
              ry="4.8"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </g>
        </>
      ) : null}

      {pose === 'beside-laptop' ? (
        <>
          <g data-part="arms">
            <path
              d="M99 135 C87 154, 90 176, 108 188 L115 178 C104 170, 101 155, 106 143"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M161 135 C175 152, 174 175, 158 188 L151 178 C161 170, 162 155, 155 143"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </g>
          <g data-part="props">
            <path
              d="M52 196 L222 196"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <rect
              x="58"
              y="196"
              width="158"
              height="9"
              fill="var(--color-accent-warm, #7A5A3C)"
              fillOpacity="0.28"
            />
            <path
              d="M158 195 L167 148 L218 148 L210 195 Z"
              fill="var(--color-paper-tint, #E6D8BC)"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M144 195 L210 195 L202 200 L138 200 Z"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M172 160 L198 160 M171 167 L206 167 M170 174 L193 174 M169 181 L202 181"
              stroke="var(--color-accent, #5F7B5E)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M72 196 L74 182 L88 182 L90 196 Z"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.5"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M81 182 C75 171, 70 170, 71 176 C73 180, 78 182, 81 182 Z M81 182 C87 171, 92 170, 91 176 C89 180, 84 182, 81 182 Z"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.6"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </g>
          <g data-part="hands">
            <ellipse
              cx="114"
              cy="189"
              rx="6"
              ry="4.5"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <ellipse
              cx="154"
              cy="189"
              rx="6"
              ry="4.5"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </g>
        </>
      ) : null}

      {pose === 'arranging-flowers' ? (
        <>
          <g data-part="arms">
            <path
              d="M99 135 C86 154, 91 174, 114 176 L116 165 C103 163, 99 152, 105 142"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M161 135 C177 148, 179 167, 165 174 L158 164 C166 159, 165 149, 155 142"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </g>
          <g data-part="props">
            <path
              d="M119 170 C114 182, 117 198, 123 200 L139 200 C145 198, 148 182, 143 170 Z"
              fill="var(--color-paper-tint, #E6D8BC)"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M126 170 C123 156, 118 148, 116 140 M131 170 C131 154, 131 142, 132 132 M136 170 C140 156, 147 149, 153 142"
              stroke="var(--color-accent, #5F7B5E)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M124 156 C117 151, 112 153, 115 158 C118 160, 122 158, 124 156 Z"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.65"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <circle
              cx="116"
              cy="138"
              r="6"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.7"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <circle
              cx="132"
              cy="131"
              r="7"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.78"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <circle cx="132" cy="131" r="2.2" fill="var(--color-accent-warm, #7A5A3C)" />
            <circle
              cx="153"
              cy="141"
              r="5.5"
              fill="var(--color-accent-rose, #D9A5A6)"
              fillOpacity="0.7"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          </g>
          <g data-part="hands">
            <ellipse
              cx="115"
              cy="174"
              rx="6"
              ry="4.8"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <ellipse
              cx="160"
              cy="166"
              rx="5.8"
              ry="4.8"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </g>
        </>
      ) : null}

      {pose === 'holding-camera' ? (
        <>
          <g data-part="arms">
            <path
              d="M99 135 C86 146, 87 161, 104 162 L108 152 C98 151, 98 145, 105 140"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M161 135 C174 146, 173 161, 156 162 L152 152 C162 151, 162 145, 155 140"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </g>
          <g data-part="props">
            <rect
              x="105"
              y="141"
              width="50"
              height="31"
              rx="4"
              fill="var(--color-paper-tint, #E6D8BC)"
              stroke="currentColor"
              strokeWidth="1.9"
            />
            <rect
              x="105"
              y="141"
              width="50"
              height="9"
              rx="2"
              fill="var(--color-accent-warm, #7A5A3C)"
              fillOpacity="0.45"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <circle
              cx="130"
              cy="158"
              r="10"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <circle
              cx="130"
              cy="158"
              r="5.5"
              fill="var(--color-accent-soft, #9DB09A)"
              fillOpacity="0.45"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <rect
              x="140"
              y="137"
              width="8"
              height="4"
              rx="1"
              fill="var(--color-accent-warm, #7A5A3C)"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </g>
          <g data-part="hands">
            <ellipse
              cx="104"
              cy="157"
              rx="5.5"
              ry="5"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <ellipse
              cx="156"
              cy="157"
              rx="5.5"
              ry="5"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </g>
        </>
      ) : null}

      {pose === 'turning-pages' ? (
        <>
          <g data-part="arms">
            <path
              d="M99 135 C86 154, 88 175, 102 181 L107 170 C99 166, 98 153, 105 142"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M161 135 C175 152, 174 172, 159 175 L154 164 C162 162, 162 151, 155 142"
              fill="var(--color-paper-alt, #F3EAD3)"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </g>
          <g data-part="props">
            <path
              d="M84 167 L130 174 L176 167 L179 205 L130 212 L81 205 Z"
              fill="var(--color-accent-warm, #7A5A3C)"
              fillOpacity="0.45"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M88 164 L130 171 L172 164 L174 200 L130 207 L86 200 Z"
              fill="var(--color-ivory, #FBF6EA)"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M130 171 L130 207" stroke="currentColor" strokeWidth="1.2" />
            <g className={pageTurnClass}>
              <path
                d="M130 171 C138 154, 154 150, 162 159 L162 195 C152 190, 138 194, 130 207 Z"
                fill="var(--color-paper-alt, #F3EAD3)"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </g>
          </g>
          <g data-part="hands">
            <ellipse
              cx="94"
              cy="183"
              rx="6"
              ry="4.8"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <ellipse
              cx="162"
              cy="170"
              rx="6"
              ry="4.8"
              fill="#F7E3D4"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </g>
        </>
      ) : null}
    </svg>
  );
}
