import type { Section } from "../content/types";

// 같은 글에서 여러 절이 검색어를 나눠 가질 수 있다. 결과에는 제목과 가장 가까운 절을 표시한다.
export function matchingSectionTitle(sections: readonly Section[], tokens: readonly string[]) {
  if (!tokens.length) return undefined;
  const phrase = tokens.join(" ");
  const words = [...new Set(tokens)];
  let best = 0;
  let title: string | undefined;
  for (const section of sections) {
    const heading = section.title.toLowerCase().replace(/\s+/g, " ").trim();
    if (heading === phrase) return section.title;
    const children = section.subsections?.map((s) => s.title.toLowerCase().replace(/\s+/g, " ").trim()) ?? [];
    const labels = [heading, ...children];
    // 하위 제목에서 찾았을 때도 해당 절의 이름을 쓴다. 동점이면 목차 순서를 지킨다.
    const hits = words.filter((word) => labels.some((s) => s.includes(word))).length;
    const score = children.includes(phrase) ? words.length + 2
      : labels.some((s) => s.includes(phrase)) ? words.length + 1
      : hits;
    if (score > best) {
      best = score;
      title = section.title;
    }
  }
  return title;
}
