// Pixel sizes of the project screenshots, so the browser keeps their space while they load.
export const imageSize: Record<string, [number, number]> = {
  '/projects/ai-email-triage.webp': [1400, 536],
  '/projects/ask-the-rules.webp': [1400, 786],
  '/projects/conflict-news-radar.webp': [1400, 621],
  '/projects/flink-grocery-power-bi.webp': [1280, 741],
  '/projects/nrw-air-quality.webp': [1400, 860],
  '/projects/online-retail-analysis.webp': [1400, 630],
  '/projects/plant-co-power-bi.webp': [1400, 592],
};

// Screenshots with a white background (matplotlib defaults). On the dark site they are shown
// inverted, so a hover preview does not flash white.
export const lightImages = new Set<string>(['/projects/online-retail-analysis.webp']);
