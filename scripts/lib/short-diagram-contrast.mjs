// 브라우저가 실제로 적용한 배경색과 글자색을 비교한다. 접힌 장면도 열었을 때의 색을 검사한다.
// https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
// https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html
export function inspectShortContrast() {
  const issues = [];
  const minima = { text: null, diagram: null };
  const counts = { text: 0, diagram: 0 };
  // CSS의 rgb, oklch 표기를 같은 sRGB 공간에서 읽는다. 같은 색은 한 번만 변환한다.
  const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const samples = new Map();
  function luminance(color, backing) {
    const key = color + "/" + backing;
    if (samples.has(key)) return samples.get(key);
    context.clearRect(0, 0, 1, 1);
    for (const ink of [backing, color]) {
      if (!ink || ink === "none") continue;
      context.fillStyle = ink;
      context.fillRect(0, 0, 1, 1);
    }
    const [r, g, b, alpha] = context.getImageData(0, 0, 1, 1).data;
    if (alpha !== 255) throw new Error("불투명한 바탕색이 필요하다 " + key);
    const linear = (byte) => {
      const c = byte / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    const value = 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
    samples.set(key, value);
    return value;
  }

  function check(where, type, ink, paper) {
    const a = luminance(ink, paper);
    const b = luminance(paper);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const minimum = type === "text" ? 4.5 : 3;
    counts[type]++;
    minima[type] = Math.min(minima[type] ?? Infinity, ratio);
    if (ratio < minimum) issues.push(where + " 대비 " + ratio.toFixed(3) + " (기준 " + minimum + ")");
  }

  for (const fig of document.querySelectorAll('figure[data-viz="short-explainer"]:not(#noscript-article *)')) {
    const card = fig.querySelector("[data-viz-live-only]");
    const name = fig.dataset.shortId;
    if (!card) {
      issues.push(name + " 그림의 바탕을 찾을 수 없다");
      continue;
    }
    const bg = getComputedStyle(card).backgroundColor;
    card.querySelectorAll("svg[role=img]").forEach((svg, i) => {
      const where = name + " 장면 " + (i + 1);
      const fills = new Map();
      const corners = new Map();
      for (const mark of svg.querySelectorAll("path[data-emphasis]")) {
        const owner = mark.dataset.emphasis;
        if (!owner || corners.has(owner)) issues.push(where + " 강조 모서리 중복 또는 대상 누락");
        corners.set(owner, mark);
      }
      for (const rect of svg.querySelectorAll('rect[data-se="node"]')) {
        const { fill, stroke } = getComputedStyle(rect);
        fills.set(rect.dataset.id, fill);
        check(where + " 상자 " + rect.dataset.id, "diagram", stroke, bg);
        // 강조한 칸에는 모서리 표시와 굵기가 다른 테두리가 함께 있어야 한다.
        const width = parseFloat(getComputedStyle(rect).strokeWidth);
        const mark = corners.get(rect.dataset.id);
        if (width !== (mark ? 1.25 : 1)) issues.push(where + " 강조 모서리와 테두리가 다르다 " + rect.dataset.id);
        if (!mark) continue;
        corners.delete(rect.dataset.id);
        const style = getComputedStyle(mark);
        check(where + " 강조 모서리 " + rect.dataset.id, "diagram", style.fill, fill);
        const box = rect.getBBox(), spot = mark.getBBox();
        if (style.display === "none" || style.opacity !== "1" || style.fillOpacity !== "1" || style.visibility !== getComputedStyle(rect).visibility ||
            spot.width < 6 || spot.height < 6 || spot.width > 10 || spot.height > 10 ||
            Math.abs(spot.x - box.x) > .1 || Math.abs(spot.y - box.y) > .1) {
          issues.push(where + " 강조 모서리가 칸에서 벗어나거나 보이지 않는다 " + rect.dataset.id);
        }
      }
      if (corners.size) issues.push(where + " 대상 칸이 없는 강조 모서리");
      for (const line of svg.querySelectorAll('line[data-se="edge"]')) {
        check(where + " 연결선", "diagram", getComputedStyle(line).stroke, bg);
      }
      for (const tip of svg.querySelectorAll("marker path")) {
        check(where + " 화살촉", "diagram", getComputedStyle(tip).fill, bg);
      }
      for (const t of svg.querySelectorAll("text[data-se]")) {
        const onNode = t.dataset.se === "label" || t.dataset.se === "role";
        const backing = onNode ? fills.get(t.dataset.owner) : bg;
        if (!backing) issues.push(where + " 글자가 속한 상자를 찾을 수 없다 " + t.textContent);
        else check(where + " " + t.textContent, "text", getComputedStyle(t).fill, backing);
      }
    });
    for (const el of card.querySelectorAll("[data-se-text], [data-se-text] span, [data-se-text] strong")) {
      if (el.closest("button:disabled") || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
      let ancestor = el;
      while (ancestor !== card && getComputedStyle(ancestor).backgroundColor === "rgba(0, 0, 0, 0)") ancestor = ancestor.parentElement;
      check(name + " " + el.textContent.trim().slice(0, 24), "text", getComputedStyle(el).color, getComputedStyle(ancestor).backgroundColor);
    }
  }
  return { issues, minima, counts };
}
