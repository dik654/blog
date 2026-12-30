import appendices from "./ai-registration-appendices.json" with { type: "json" };

// 본문에서 확인한 부록만 글과 ID를 짝지어 둔다. review, return-map, paper-*도 주절일 수 있다.
// 장면이 가리키는 ID는 항상 주절로 대조한다. 일부 논문과 복귀 링크는 주절 사이에 놓인다.
export function aiRegistrationIssues(articles, flows) {
  if (!articles.length) return ["AI 공개 목차가 비어 있다"];
  const issues = [];
  const published = new Set();
  for (const { slug, sections } of articles) {
    const fail = message => issues.push(`ai/${slug}: ${message}`);
    if (published.has(slug)) fail("글이 두 번 등록돼 있다");
    published.add(slug);
    const targets = flows[slug]?.scenes.map(s => s.target);
    if (!targets?.length || targets.some(id => !id?.trim())) {
      fail("글 머리에 이동 대상이 없다");
      continue;
    }
    const main = new Set(targets);
    if (main.size !== targets.length) fail("같은 절을 여러 장면이 가리킨다");
    const seen = new Set();
    for (const { id } of sections.flatMap(s => [s, ...(s.subsections ?? [])])) {
      if (!id?.trim() || seen.has(id)) fail(`목차 ID가 비었거나 중복됐다 (${id})`);
      seen.add(id);
    }
    const ids = [];
    for (const { id } of sections) {
      if (!main.has(id) && Object.hasOwn(appendices, id) && appendices[id].includes(slug)) {
        const end = ["prediction-questions", "sources", "glossary"].includes(id);
        if (!ids.length || (end && ids.length < targets.length)) fail(`부록 ${id}의 위치를 확인한다`);
        continue;
      }
      ids.push(id);
    }
    if (ids.length !== targets.length || ids.some((id, i) => id !== targets[i])) {
      fail(`목차 주절 [${ids.join(", ")}]과 글 머리의 이동 대상 [${targets.join(", ")}]이 다르다`);
    }
  }
  for (const slug of Object.keys(flows)) {
    if (!published.has(slug)) issues.push(`ai/${slug}: 공개 목차에 글이 없다`);
  }
  return issues;
}
