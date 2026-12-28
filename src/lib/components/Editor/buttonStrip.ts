// Renders one Fabric action preset in frame-local coordinates without touching editor history.
import { actionStates, pressOffset, type ActionState } from '../../templates/presets';

interface Layer {
  __button?: string;
  type: string;
  group?: unknown;
  canvas?: { skipOffscreen: boolean };
  objectCaching: boolean;
  getObjects?(): Layer[];
  calcTransformMatrix(): number[];
  render(context: CanvasRenderingContext2D): void;
}

export type StripError = 'stripAdd' | 'stripSelect' | 'stripIncomplete' | 'stripFailed';

/** Match only complete, unambiguous placements. Layer order can change after editing. */
export function findButton(layers: Layer[], selected?: Layer) {
  const key = (layer: Layer) => typeof layer.__button === 'string' ? layer.__button.split('/')[0] : undefined;
  const marked = layers.filter(key);
  // A grouped button is still a placement. Never silently export a different ungrouped one.
  function containsButton(layer: Layer): boolean {
    return Boolean(key(layer) || layer.getObjects?.().some(containsButton));
  }
  const grouped = layers.filter(layer => !key(layer) && containsButton(layer));
  if (selected && grouped.includes(selected)) return 'stripIncomplete';
  if (!marked.length) return grouped.length ? 'stripIncomplete' : 'stripAdd';
  const keys = new Set(marked.map(key));
  const target = keys.size === 1 && !grouped.length ? key(marked[0]) : selected && key(selected);
  if (!target) return 'stripSelect';
  const members = marked.filter(layer => key(layer) === target);
  const state = actionStates.find(s => members.every(layer => layer.__button?.split('/')[1] === s));
  const byRole = (role: string) => members.find(layer => layer.__button === target + '/' + state + '/' + role);
  const frame = byRole('frame');
  const icon = byRole('icon');
  const label = byRole('label');
  if (members.length !== 3 || !frame || !icon || !label || !state
      || frame.type !== 'group' || icon.type !== 'group'
      || label.type !== 'i-text' || members.some(layer => layer.group)) return 'stripIncomplete';
  return { frame, icon, label, state };
}

// Each cell is twice the original SVG size. Never derive a URL from user text or stored metadata.
const cellWidth = 560;
const cellHeight = 200;

async function loadFrame(base: string, state: ActionState) {
  const image = new Image();
  image.src = base + '/templates/buttons/action-' + state + '.svg';
  const timeout = window.setTimeout(() => { image.src = ''; }, 10000);
  try {
    await image.decode();
    return image;
  } finally {
    window.clearTimeout(timeout);
  }
}

// Fabric caches at editor zoom. Render the original paths and glyphs at export resolution instead.
function drawLayer(ctx: CanvasRenderingContext2D, layer: Layer) {
  const layers = [layer, ...(layer.getObjects?.() ?? [])];
  const caching = layers.map(item => item.objectCaching);
  const canvas = layer.canvas;
  const skip = canvas?.skipOffscreen;
  try {
    // The editor viewport is unrelated to the export bounds. Restore before the next event.
    if (canvas) canvas.skipOffscreen = false;
    layers.forEach(item => { item.objectCaching = false; });
    layer.render(ctx);
  } finally {
    if (canvas && skip !== undefined) canvas.skipOffscreen = skip;
    layers.forEach((item, index) => { item.objectCaching = caching[index]; });
  }
}

/** Returns one transparent PNG or a localized error key. Snapshot edits before awaiting the frames. */
export async function renderButtonStrip(base: string, layers: Layer[], selected?: Layer): Promise<Blob | StripError> {
  const button = findButton(layers, selected);
  if (typeof button === 'string') return button;
  const output = document.createElement('canvas');
  output.width = cellWidth * actionStates.length;
  output.height = cellHeight;
  const ctx = output.getContext('2d');
  if (!ctx) return 'stripFailed';

  // Fabric's object matrix maps the frame center to canvas space, even after a move or rotation.
  const inverse = new DOMMatrix(button.frame.calcTransformMatrix()).inverse();
  if (!inverse.is2D || !Number.isFinite(inverse.a)) return 'stripIncomplete';
  actionStates.forEach((state, index) => {
    ctx.save();
    ctx.translate(index * cellWidth, 0);
    ctx.beginPath();
    ctx.rect(0, 0, cellWidth, cellHeight);
    ctx.clip();
    ctx.translate(cellWidth / 2, cellHeight / 2);
    ctx.scale(2, 2);
    ctx.translate(0, pressOffset(state) - pressOffset(button.state));
    ctx.transform(inverse.a, inverse.b, inverse.c, inverse.d, inverse.e, inverse.f);
    drawLayer(ctx, button.icon);
    drawLayer(ctx, button.label);
    ctx.restore();
  });

  const frames = await Promise.all(actionStates.map(state => loadFrame(base, state)));
  ctx.globalCompositeOperation = 'destination-over';
  frames.forEach((image, index) => ctx.drawImage(image, index * cellWidth, 0, cellWidth, cellHeight));
  return new Promise(resolve => output.toBlob(blob => resolve(blob ?? 'stripFailed'), 'image/png'));
}
