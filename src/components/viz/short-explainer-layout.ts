import {
  SHORT_NODE_H,
  SHORT_NODE_H_PLAIN,
  SHORT_NODE_W,
  SHORT_ROW,
  SHORT_VIEW_HEIGHT,
  SHORT_VIEW_WIDTH,
  type ShortDiagram,
  type ShortNode,
  type ShortZoom,
  type ShortPulseKind,
  type ShortTone,
} from "./short-explainer-types.ts";

/**
 * 쇼츠형 설명 그림의 배치 계산입니다.
 *
 * 상자·선·화살표·라벨이 어디에 놓이는지를 React 밖의 순수 함수로 계산합니다.
 * 컴포넌트(ShortExplainer.tsx)는 이 결과를 그대로 그리고, 감사(short-explainer-check.ts)는 같은 결과로
 * 겹침·잘림·빈 공간을 검사합니다. 그래서 "그린 것"과 "검사한 것"이 어긋나지 않습니다.
 * 실제 글자 폭은 브라우저에서만 알 수 있으므로, 여기의 폭은 조금 넉넉한 추정값이고
 * scripts/check-short-explainer-render.mjs가 실제 렌더 결과로 한 번 더 확인합니다.
 */

/**
 * 글자 크기(viewBox 단위). 좌표 1 ≈ 360px 화면의 1px이므로 그대로 실제 px 하한이 됩니다.
 * 휴대폰 기준: 상자 이름 15px, 상자 역할·선 라벨·자유 글씨 14px 이상.
 */
export const SHORT_FONT = { label: 15, role: 14, note: 14 } as const;
/** 글자 종류별 휴대폰 최소 크기(px). 상자 이름 15, 그 밖(역할·선·점 라벨·자유 글씨) 14. 렌더 검사와 같은 값이다. */
export const SHORT_MIN_TEXT: Record<string, number> = { label: 15, role: 14, edge: 14, pulse: 14, mark: 14 };
/** 상자가 적은 초반 장면을 키워 그릴 때의 최대 배율. 이보다 크게 키우면 장면마다 크기가 너무 출렁입니다. */
export const SHORT_MAX_FIT = 1.45;
/** 내용 둘레 여백(viewBox 단위). */
const PAD = 2;
/** 화살촉 길이. 선 끝을 상자 테두리에서 이만큼 띄우지 않으면 촉이 상자 안으로 들어갑니다. */
export const SHORT_ARROW = 6;
/** 선과 라벨 글자 상자 사이 틈. 정지 상태 점(반지름 3.4)과도 겹치지 않는 값입니다. */
const LABEL_GAP_EXTRA = 4;

/** 위 그림의 한 점을 확대된 장면의 좌표계로 옮긴다. 두 무대의 화면 비율은 같다. */
export function zoomOrigin(view: Box, zoom?: ShortZoom) {
  if (!zoom?.origin) return { x: view.x + view.w / 2, y: view.y + view.h / 2 };
  const { sourceView: source, origin } = zoom;
  if (!source || source.w <= 0 || source.h <= 0) return origin;
  return {
    x: view.x + ((origin.x - source.x) / source.w) * view.w,
    y: view.y + ((origin.y - source.y) / source.h) * view.h,
  };
}

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type ShortTextKind = "label" | "role" | "edge" | "mark" | "pulse";

export interface LaidNode extends Box {
  id: string;
  label: string;
  role?: string;
  tone: ShortTone;
  highlighted: boolean;
}

export interface LaidText {
  kind: ShortTextKind;
  /** label·role이면 상자 id, edge·pulse면 선의 from→to */
  owner?: string;
  text: string;
  /** 글자 줄의 기준점. y는 세로 가운데(dominant-baseline: central) */
  x: number;
  y: number;
  anchor: "start" | "middle" | "end";
  size: number;
  bold: boolean;
  tone?: ShortTone | ShortPulseKind;
  /** 추정 글자 상자 */
  box: Box;
}

export interface LaidLine {
  from: string;
  to: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dashed: boolean;
  arrowStart: boolean;
  arrowEnd: boolean;
}

export interface LaidPulse {
  kind: ShortPulseKind;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay: number;
  /** 움직이지 않을 때(prefers-reduced-motion) 점을 둘 자리. 같은 선의 점 여럿이 겹치지 않게 나눠 둡니다. */
  sx: number;
  sy: number;
}

export interface ShortLayout {
  nodes: LaidNode[];
  lines: LaidLine[];
  texts: LaidText[];
  pulses: LaidPulse[];
  /** 그린 것 전체를 감싸는 상자 */
  content: Box;
  /** 실제로 쓰는 viewBox. 내용을 가운데 두고, 작은 장면은 SHORT_MAX_FIT까지 키웁니다. */
  view: Box;
  /** 기본 좌표계 대비 배율(1 이상이어야 360px 화면에서 글자가 기준 크기 이상) */
  fit: number;
}

export function nodeSize(node: ShortNode) {
  return { w: node.w ?? SHORT_NODE_W, h: node.h ?? (node.role ? SHORT_NODE_H : SHORT_NODE_H_PLAIN) };
}

/** 글자 폭 추정. 한글·한자는 1em, 숫자 0.58em, 라틴 0.56em 안팎으로 조금 넉넉하게 잡습니다. */
export function textWidth(text: string, size: number, bold = false) {
  let em = 0;
  for (const ch of text) {
    if (/[ㄱ-힣一-鿿]/.test(ch)) em += 1.0;
    else if (/[0-9]/.test(ch)) em += 0.6;
    else if (ch === " ") em += 0.28;
    else if (/[A-Z]/.test(ch)) em += 0.66;
    else if (/[a-z]/.test(ch)) em += 0.56;
    else if (/[.,:;'`!|]/.test(ch)) em += 0.3;
    else if (/[()[\]{}]/.test(ch)) em += 0.36;
    else if (/[·・]/.test(ch)) em += 0.36;
    else if (/[→←…×÷√+=−\-–—^_/%]/.test(ch)) em += ch === "→" || ch === "←" || ch === "…" ? 1.0 : 0.62;
    else em += 0.7;
  }
  return em * size * (bold ? 1.04 : 1);
}

function textBox(text: string, x: number, y: number, anchor: LaidText["anchor"], size: number, bold: boolean): Box {
  const w = textWidth(text, size, bold);
  const left = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
  const h = size * 1.2;
  return { x: left, y: y - h / 2, w, h };
}

function center(node: LaidNode) {
  return { x: node.x + node.w / 2, y: node.y + node.h / 2 };
}

/** 두 상자 중심을 잇는 선을 각 상자 테두리 바깥 gap 지점에서 자릅니다. */
function clipSegment(a: LaidNode, b: LaidNode, gapA: number, gapB: number) {
  const ca = center(a);
  const cb = center(b);
  const dx = cb.x - ca.x;
  const dy = cb.y - ca.y;
  const len = Math.hypot(dx, dy) || 1;
  const cut = (node: LaidNode, gap: number) => {
    const tx = dx === 0 ? Infinity : node.w / 2 / Math.abs(dx);
    const ty = dy === 0 ? Infinity : node.h / 2 / Math.abs(dy);
    return Math.min(Math.min(tx, ty) + gap / len, 0.5);
  };
  const ta = cut(a, gapA);
  const tb = cut(b, gapB);
  return { x1: ca.x + dx * ta, y1: ca.y + dy * ta, x2: cb.x - dx * tb, y2: cb.y - dy * tb };
}

/**
 * 선 라벨 자리: 선 가운데에서 수직 방향으로, 글자 상자가 선에 닿지 않을 만큼 띄웁니다.
 * above-right는 위쪽(세로선이면 오른쪽), below-left는 그 반대편입니다. 대각선도 같은 규칙이라 라벨이 선을 덮지 않습니다.
 */
function sideLabel(
  text: string,
  seg: { x1: number; y1: number; x2: number; y2: number },
  side: "above-right" | "below-left",
) {
  const size = SHORT_FONT.note;
  const w = textWidth(text, size, false);
  const h = size * 1.2;
  const mx = (seg.x1 + seg.x2) / 2;
  const my = (seg.y1 + seg.y2) / 2;
  const dx = seg.x2 - seg.x1;
  const dy = seg.y2 - seg.y1;
  const len = Math.hypot(dx, dy) || 1;
  let nx = -dy / len;
  let ny = dx / len;
  // above-right 쪽 법선: 위(ny<0)를, 거의 세로선이면 오른쪽(nx>0)을 고릅니다.
  const isAbove = Math.abs(ny) > 0.05 ? ny < 0 : nx > 0;
  if (isAbove !== (side === "above-right")) {
    nx = -nx;
    ny = -ny;
  }
  const distance = (Math.abs(nx) * w) / 2 + (Math.abs(ny) * h) / 2 + LABEL_GAP_EXTRA;
  const x = mx + nx * distance;
  const y = my + ny * distance;
  return { x, y, anchor: "middle" as const, box: textBox(text, x, y, "middle", size, false) };
}

function union(boxes: Box[]): Box {
  if (boxes.length === 0) return { x: 0, y: 0, w: SHORT_VIEW_WIDTH, h: SHORT_VIEW_HEIGHT };
  const x1 = Math.min(...boxes.map((b) => b.x));
  const y1 = Math.min(...boxes.map((b) => b.y));
  const x2 = Math.max(...boxes.map((b) => b.x + b.w));
  const y2 = Math.max(...boxes.map((b) => b.y + b.h));
  return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
}

export function layoutShortDiagram(diagram: ShortDiagram): ShortLayout {
  const highlighted = new Set(diagram.highlight ?? []);
  const nodes: LaidNode[] = diagram.nodes.map((node) => ({
    id: node.id,
    label: node.label,
    role: node.role,
    tone: node.tone ?? "base",
    highlighted: highlighted.has(node.id),
    x: node.x,
    y: node.y,
    ...nodeSize(node),
  }));
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const texts: LaidText[] = [];
  const lines: LaidLine[] = [];
  const pulses: LaidPulse[] = [];

  for (const node of nodes) {
    const cx = node.x + node.w / 2;
    const labelY = node.role ? node.y + node.h / 2 - 8.5 : node.y + node.h / 2;
    texts.push({
      kind: "label",
      owner: node.id,
      text: node.label,
      x: cx,
      y: labelY,
      anchor: "middle",
      size: SHORT_FONT.label,
      bold: true,
      tone: node.tone,
      box: textBox(node.label, cx, labelY, "middle", SHORT_FONT.label, true),
    });
    if (node.role) {
      const roleY = node.y + node.h / 2 + 9.5;
      texts.push({
        kind: "role",
        owner: node.id,
        text: node.role,
        x: cx,
        y: roleY,
        anchor: "middle",
        size: SHORT_FONT.role,
        bold: false,
        box: textBox(node.role, cx, roleY, "middle", SHORT_FONT.role, false),
      });
    }
  }

  for (const edge of diagram.edges ?? []) {
    const a = byId.get(edge.from);
    const b = byId.get(edge.to);
    if (!a || !b) continue;
    const dir = edge.dir ?? "forward";
    const arrowEnd = dir !== "none";
    const arrowStart = dir === "both";
    const seg = clipSegment(a, b, arrowStart ? 2 : 2, arrowEnd ? 2 : 2);
    lines.push({ from: edge.from, to: edge.to, ...seg, dashed: Boolean(edge.dashed), arrowStart, arrowEnd });
    if (edge.label) {
      const placed = sideLabel(edge.label, seg, edge.labelSide === "flip" ? "below-left" : "above-right");
      texts.push({
        kind: "edge",
        owner: `${edge.from}→${edge.to}`,
        text: edge.label,
        size: SHORT_FONT.note,
        bold: false,
        ...placed,
      });
    }
  }

  // 같은 두 상자 사이(방향 무관)의 점 개수와 순번. 정지 상태에서 선을 n+1 등분한 자리에 하나씩 둡니다.
  const pairKey = (from: string, to: string) => [from, to].sort().join("|");
  const pairTotal = new Map<string, number>();
  for (const pulse of diagram.pulses ?? []) {
    const key = pairKey(pulse.from, pulse.to);
    pairTotal.set(key, (pairTotal.get(key) ?? 0) + 1);
  }
  const pairSeen = new Map<string, number>();
  for (const pulse of diagram.pulses ?? []) {
    const a = byId.get(pulse.from);
    const b = byId.get(pulse.to);
    if (!a || !b) continue;
    const seg = clipSegment(a, b, 2, 2);
    const key = pairKey(pulse.from, pulse.to);
    const order = pairSeen.get(key) ?? 0;
    pairSeen.set(key, order + 1);
    const total = pairTotal.get(key) ?? 1;
    // 이름순으로 앞선 상자 쪽에서 잰 비율이라, 방향이 반대인 점끼리도 같은 축에서 나뉩니다.
    const forward = [pulse.from, pulse.to].sort()[0] === pulse.from;
    const t = (order + 1) / (total + 1);
    const along = forward ? t : 1 - t;
    pulses.push({
      kind: pulse.kind,
      ...seg,
      delay: pulse.delay ?? 0,
      sx: seg.x1 + (seg.x2 - seg.x1) * along,
      sy: seg.y1 + (seg.y2 - seg.y1) * along,
    });
    if (pulse.label) {
      const placed = sideLabel(pulse.label, seg, pulse.labelSide === "flip" ? "above-right" : "below-left");
      texts.push({
        kind: "pulse",
        owner: `${pulse.from}→${pulse.to}`,
        text: pulse.label,
        size: SHORT_FONT.note,
        bold: false,
        tone: pulse.kind,
        ...placed,
      });
    }
  }

  for (const mark of diagram.marks ?? []) {
    const anchor = mark.anchor ?? "middle";
    const bold = mark.tone === "accent";
    texts.push({
      kind: "mark",
      text: mark.text,
      x: mark.x,
      y: mark.y,
      anchor,
      size: SHORT_FONT.note,
      bold,
      tone: mark.tone,
      box: textBox(mark.text, mark.x, mark.y, anchor, SHORT_FONT.note, bold),
    });
  }

  const raw = union([
    ...nodes,
    ...texts.map((t) => t.box),
    ...lines.map((l) => union([{ x: l.x1, y: l.y1, w: 0, h: 0 }, { x: l.x2, y: l.y2, w: 0, h: 0 }])),
  ]);
  const content = { x: raw.x - PAD, y: raw.y - PAD, w: raw.w + PAD * 2, h: raw.h + PAD * 2 };
  const fit = Math.min(SHORT_VIEW_WIDTH / content.w, SHORT_VIEW_HEIGHT / content.h, SHORT_MAX_FIT);
  const vw = SHORT_VIEW_WIDTH / fit;
  const vh = SHORT_VIEW_HEIGHT / fit;
  const cx = content.x + content.w / 2;
  const cy = content.y + content.h / 2;
  return { nodes, lines, texts, pulses, content, view: { x: cx - vw / 2, y: cy - vh / 2, w: vw, h: vh }, fit };
}

/** 높이 280px에서 머리글 45px과 카드 위 여백 2px을 뺀다. 아래에 1px을 남긴다. */
const LANDSCAPE_HEIGHT = 232;
const ROW_PITCH = SHORT_ROW[1] - SHORT_ROW[0];
const TIGHT_NODE_H = 42;
const TIGHT_PITCH = (LANDSCAPE_HEIGHT - PAD * 2 - TIGHT_NODE_H) / (SHORT_ROW.length - 1);

/** 네 줄의 중심 간격을 74에서 62로 줄인다. 선과 이동하는 점은 새 상자의 테두리에서 다시 잇는다. */
function packRows(diagram: ShortDiagram): ShortDiagram {
  // 자유롭게 놓은 상자에는 네 줄 격자의 간격을 적용하지 않는다.
  if (!diagram.nodes.every(node => SHORT_ROW.some(y => y === node.y) && nodeSize(node).h === SHORT_NODE_H)) {
    return diagram;
  }
  const first = SHORT_ROW[0] + SHORT_NODE_H / 2;
  const center = (y: number) => PAD + TIGHT_NODE_H / 2 + (y - first) * TIGHT_PITCH / ROW_PITCH;
  const nodes = diagram.nodes.map(node => ({
    ...node,
    y: center(node.y + SHORT_NODE_H / 2) - TIGHT_NODE_H / 2,
    h: TIGHT_NODE_H,
  }));
  // 28px 틈에서 4px 치우친 주석은 20px 틈의 가운데로 옮겨 두 상자와 떨어뜨린다.
  const marks = diagram.marks?.map(mark => {
    const gap = SHORT_ROW[0] + (SHORT_NODE_H + ROW_PITCH) / 2;
    const middle = gap + Math.round((mark.y - gap) / ROW_PITCH) * ROW_PITCH;
    return { ...mark, y: center(Math.abs(middle - mark.y) <= 4 ? middle : mark.y) };
  });
  return { ...diagram, nodes, marks };
}

/** 글 머리에서는 가장 높은 장면을 기준으로 위아래 여백을 함께 줄인다.
 * 짧은 가로 화면에서도 한 좌표 단위를 1px 이상으로 유지한다. */
export function layoutShortScenes(diagrams: readonly ShortDiagram[], trimMargins: boolean, shortLandscape = false) {
  const layouts = diagrams.map(diagram => {
    const layout = layoutShortDiagram(diagram);
    if (!shortLandscape || layout.content.h <= LANDSCAPE_HEIGHT) return layout;
    return layoutShortDiagram(packRows(diagram));
  });
  const regular = trimMargins
    ? Math.min(SHORT_VIEW_HEIGHT, Math.max(156, ...layouts.map(({ content, fit }) => Math.ceil(content.h * fit + 24))))
    : SHORT_VIEW_HEIGHT;
  const height = shortLandscape
    ? Math.min(regular, Math.max(LANDSCAPE_HEIGHT, ...layouts.map(l => Math.ceil(l.content.h))))
    : regular;
  if (height < SHORT_VIEW_HEIGHT) {
    for (const layout of layouts) {
      const { view, content } = layout;
      // 확대된 그림은 남은 높이에 맞춰 확대율을 조절하되 원래 크기보다 작게 그리지 않는다.
      if (shortLandscape && content.h * layout.fit > height) {
        layout.fit = Math.max(1, height / content.h);
        const w = SHORT_VIEW_WIDTH / layout.fit;
        view.x += (view.w - w) / 2;
        view.w = w;
      }
      const h = height / layout.fit;
      view.y += (view.h - h) / 2;
      view.h = h;
    }
  }
  return { layouts, height };
}

function overlap(a: Box, b: Box, tolerance = 0.5) {
  return (
    a.x + tolerance < b.x + b.w &&
    b.x + tolerance < a.x + a.w &&
    a.y + tolerance < b.y + b.h &&
    b.y + tolerance < a.y + a.h
  );
}

function inside(inner: Box, outer: Box, padding: number) {
  return (
    inner.x >= outer.x + padding &&
    inner.y >= outer.y + padding - 1 &&
    inner.x + inner.w <= outer.x + outer.w - padding &&
    inner.y + inner.h <= outer.y + outer.h - padding + 1
  );
}

/** 선분이 상자와 만나는가(Liang–Barsky). */
export function segmentHitsBox(l: { x1: number; y1: number; x2: number; y2: number }, box: Box, shrink = 0.5) {
  const x0 = box.x + shrink;
  const y0 = box.y + shrink;
  const x1 = box.x + box.w - shrink;
  const y1 = box.y + box.h - shrink;
  const dx = l.x2 - l.x1;
  const dy = l.y2 - l.y1;
  let t0 = 0;
  let t1 = 1;
  const clip = (p: number, q: number) => {
    if (p === 0) return q >= 0;
    const r = q / p;
    if (p < 0) {
      if (r > t1) return false;
      if (r > t0) t0 = r;
    } else {
      if (r < t0) return false;
      if (r < t1) t1 = r;
    }
    return true;
  };
  return (
    clip(-dx, l.x1 - x0) && clip(dx, x1 - l.x1) && clip(-dy, l.y1 - y0) && clip(dy, y1 - l.y1) && t0 <= t1
  );
}

/** 쇼츠 그림 공통 기하 규칙: 무대 대비 내용이 차지해야 하는 최소 면적 비율 */
export const SHORT_MIN_FILL = 0.3;

/**
 * 배치 결과의 기하 문제. 브라우저 검사(check-short-explainer-render.mjs)와 같은 규칙을 추정 폭으로 돌립니다.
 * - 글자끼리, 글자와 남의 상자가 겹치는가
 * - 상자 이름·역할이 제 상자 안에 들어가는가
 * - 선이 글자나, 잇지 않는 상자를 가로지르는가
 * - 상자끼리 겹치는가
 * - 360px 화면에서 글자가 기준(15·14px) 아래로 줄어드는가(fit < 1)
 * - 내용이 무대에 비해 너무 작아 빈 공간이 많은가
 */
export function layoutProblems(layout: ShortLayout): string[] {
  const problems: string[] = [];
  const { nodes, texts, lines } = layout;
  for (const text of texts) {
    // 좌표 1 ≈ 360px 화면 1px이고 fit ≥ 1이므로, 좌표 단위 글자 크기가 곧 휴대폰 실제 크기의 하한이다.
    const need = SHORT_MIN_TEXT[text.kind] ?? SHORT_MIN_TEXT.edge;
    if (text.size * Math.min(layout.fit, 1) < need) problems.push(`글자 "${text.text}"가 ${text.size}px로 기준 ${need}px보다 작습니다`);
  }
  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i];
      const b = texts[j];
      if (a.owner && a.owner === b.owner && (a.kind === "label" || a.kind === "role")) continue;
      if (overlap(a.box, b.box)) problems.push(`글자 "${a.text}"와 "${b.text}"가 겹칩니다`);
    }
  }
  for (const text of texts) {
    for (const node of nodes) {
      if ((text.kind === "label" || text.kind === "role") && text.owner === node.id) {
        if (!inside(text.box, node, 3)) problems.push(`"${text.text}"가 상자 "${node.label}" 밖으로 넘칩니다`);
        continue;
      }
      if (overlap(text.box, node)) problems.push(`글자 "${text.text}"가 상자 "${node.label}"와 겹칩니다`);
    }
    for (const line of lines) {
      if (segmentHitsBox(line, text.box, 1)) problems.push(`${line.from}→${line.to} 선이 글자 "${text.text}"를 가로지릅니다`);
    }
  }
  for (const line of lines) {
    for (const node of nodes) {
      if (node.id === line.from || node.id === line.to) continue;
      if (segmentHitsBox(line, node, 1)) problems.push(`${line.from}→${line.to} 선이 상자 "${node.label}"를 가로지릅니다`);
    }
    const len = Math.hypot(line.x2 - line.x1, line.y2 - line.y1);
    if (len < SHORT_ARROW * 2 + 2) problems.push(`${line.from}→${line.to} 선이 ${len.toFixed(0)} 길이로 너무 짧아 방향이 안 보입니다`);
  }
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (overlap(nodes[i], nodes[j], 0)) problems.push(`상자 "${nodes[i].label}"와 "${nodes[j].label}"가 겹칩니다`);
    }
  }
  if (layout.fit < 0.999) {
    problems.push(
      `내용(${layout.content.w.toFixed(0)}×${layout.content.h.toFixed(0)})이 기본 무대 ${SHORT_VIEW_WIDTH}×${SHORT_VIEW_HEIGHT}보다 커서 360px 화면 글자가 기준(15·14px) 아래로 줄어듭니다`,
    );
  }
  const fill = ((layout.content.w * layout.fit) / SHORT_VIEW_WIDTH) * ((layout.content.h * layout.fit) / SHORT_VIEW_HEIGHT);
  if (fill < SHORT_MIN_FILL) {
    problems.push(`내용이 무대의 ${(fill * 100).toFixed(0)}%만 채웁니다(빈 공간 과다, 기준 ${SHORT_MIN_FILL * 100}%)`);
  }
  return problems;
}
