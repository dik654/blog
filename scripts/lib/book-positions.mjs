/** 같은 장면 번호와 입출력을 글 머리 검사와 공개 목차 검사에서 쓴다. */
export function articlePositions(flows, branches) {
  const positions = new Map();
  const chapterScenes = new Map();
  for (const [category, entries] of Object.entries(flows)) {
    for (const entry of Object.values(entries)) {
      if (entry.layer !== "chapter") continue;
      for (const [index, { target, position }] of entry.scenes.entries()) {
        if (!target) continue;
        const route = target.includes("/") ? target : category + "/" + target;
        if (chapterScenes.has(route)) throw new Error(route + " 글을 가리키는 장면이 여러 곳에 있다");
        chapterScenes.set(route, { route, id: entry.spec.id, index });
        positions.set(route, position);
      }
    }
  }
  for (const [route, branch] of Object.entries(branches)) {
    if (positions.has(route)) throw new Error(route + " 글이 장 본문과 곁가지에 중복 등록됐다");
    positions.set(route, branch.position);
  }
  return { positions, chapterScenes };
}

/** 글별 그림이 있는 글은 --ledger가 절 이동까지 검사한다. 장 그림으로 시작하는 글을 따로 고른다. */
export function chapterChecks(routes, index, articles) {
  const checks = new Map();
  for (const route of routes) {
    const [category, slug] = route.split("/");
    const expected = index.positions.get(route);
    if (![expected?.input, expected?.label, expected?.output].every((s) => s?.trim())) {
      throw new Error(route + " 글의 위치에 입력, 현재 단계, 출력이 모두 필요하다");
    }
    if (articles[category]?.[slug]) continue;
    const chapter = index.chapterScenes.get(route);
    if (!chapter) throw new Error(route + " 글에 장 그림도 글별 그림도 없다");
    checks.set(route, { expected, chapter });
  }
  return checks;
}
