import { imageRegistry } from './image-registry.js';

export const visualGuideData = buildVisualGuideData(imageRegistry);

function buildVisualGuideData(entries) {
  const data = {};
  for (const entry of entries) {
    if (entry.kind === 'thumb') {
      data[entry.key] = entry.url;
    } else if (entry.kind === 'leaf') {
      data[entry.key] = [{ img: entry.url }];
    } else {
      data[entry.key] ??= [];
      data[entry.key].push({ name: entry.name, img: entry.url });
    }
  }
  return data;
}
