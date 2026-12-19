export const MOTION_CONFIG = {
  durations: {
    printReveal: 0.4,
    pageTurn: 0.18,
    clippingHover: 0.2,
    illustrationReveal: 0.45,
    stampSpring: {
      type: 'spring' as const,
      stiffness: 340,
      damping: 16,
      mass: 0.7,
    },
  },
  character: {
    blinkMinMs: 4000,
    blinkMaxMs: 6000,
    blinkDurationMs: 150,
    waveInitialDelayMs: 400,
    waveIntervalMs: 12000,
    waveDurationMs: 1400,
    headTiltIntervalMs: 6800,
    eyeTrackMaxPx: 2.2,
  },
  environment: {
    desktopPetals: 4,
    mobilePetals: 2,
    desktopButterflies: 3,
    mobileButterflies: 1,
    desktopDoodles: 2,
    mobileDoodles: 1,
    maxConcurrentAmbient: 8,
  },
  interactive: {
    tiltMaxDeg: 2.5,
    tiltShiftPx: 4,
    parallaxRangePx: 14,
  },
} as const;
