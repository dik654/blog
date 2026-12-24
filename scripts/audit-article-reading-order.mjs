import { createServer } from "vite";
import fs from "node:fs";

const strict = process.argv.includes("--strict");
const server = await createServer({
  appType: "custom",
  logLevel: "silent",
  server: { middlewareMode: true },
});
const failures = [];
let listCount = 0;
let dependencyCount = 0;
let stagedDrawerCount = 0;
let backboneCount = 0;
const openBackbone = [];
const stageBackwardLinks = [];

function flattenSubcategories(subcategories) {
  return subcategories.flatMap((subcategory) => [
    subcategory,
    ...flattenSubcategories(subcategory.children ?? []),
  ]);
}

function indexSubcategoryDescendants(subcategories, index = new Map()) {
  for (const subcategory of subcategories) {
    const descendants = new Set([subcategory.slug]);
    const childIndex = indexSubcategoryDescendants(
      subcategory.children ?? [],
      index,
    );
    for (const child of subcategory.children ?? []) {
      for (const slug of childIndex.get(child.slug) ?? []) {
        descendants.add(slug);
      }
    }
    index.set(subcategory.slug, descendants);
  }
  return index;
}

function sourceContainsAnchor(href) {
  const [pathname, fragment] = href.split("#");
  if (!fragment) return false;
  const [, domain, slug] = pathname.split("/").filter(Boolean);
  if (!domain || !slug) return false;
  const candidates = [
    `src/pages/articles/${domain}/${slug}.tsx`,
    `src/pages/articles/${domain}/${slug}/index.tsx`,
  ];
  const articleDirectory = `src/pages/articles/${domain}/${slug}`;
  if (fs.existsSync(articleDirectory)) {
    for (const entry of fs.readdirSync(articleDirectory, { withFileTypes: true })) {
      if (entry.isFile() && entry.name.endsWith(".tsx")) {
        candidates.push(`${articleDirectory}/${entry.name}`);
      }
    }
  }
  return candidates.some((candidate) => {
    if (!fs.existsSync(candidate)) return false;
    const source = fs.readFileSync(candidate, "utf8");
    return source.includes(`id="${fragment}"`) || source.includes(`id={'${fragment}'}`);
  });
}

try {
  const { categories } = await server.ssrLoadModule("/src/content/index.ts");
  const {
    getArticleReadingOrderDiagnostics,
    getDirectArticlesInSubcategory,
    sortSubcategoriesForReading,
  } = await server.ssrLoadModule("/src/content/subcategory-navigation.ts");
  const { CATEGORY_READING_PATHS } = await server.ssrLoadModule(
    "/src/content/category-reading-paths.ts",
  );
  const { SUBCATEGORY_ARTICLE_CURRICULA } = await server.ssrLoadModule(
    "/src/content/article-reading-curricula.ts",
  );
  const { isDeclaredSubcategoryStart } = await server.ssrLoadModule(
    "/src/content/article-guidance.ts",
  );
  const {
    KUBERNETES_LEARNING_GROUPS,
    KUBERNETES_LEARNING_NODES,
  } = await server.ssrLoadModule("/src/content/kubernetes-learning-tree.ts");

  const cloud = categories.find((category) => category.slug === "cloud");
  if (!cloud) {
    failures.push("cloud category가 없어 Kubernetes 학습 지도를 검사할 수 없습니다.");
  } else {
    const kubernetesSubcategories = new Set([
      "cloud-kubernetes",
      ...KUBERNETES_LEARNING_GROUPS.map((group) => group.slug),
    ]);
    const publicKubernetesArticles = cloud.articles.filter((article) =>
      kubernetesSubcategories.has(article.subcategory),
    );
    const nodeBySlug = new Map(
      KUBERNETES_LEARNING_NODES.map((node) => [node.slug, node]),
    );
    const groupById = new Map(
      KUBERNETES_LEARNING_GROUPS.map((group) => [group.id, group]),
    );
    const missingNodes = publicKubernetesArticles
      .map((article) => article.slug)
      .filter((slug) => !nodeBySlug.has(slug));
    const staleNodes = KUBERNETES_LEARNING_NODES
      .map((node) => node.slug)
      .filter((slug) => !publicKubernetesArticles.some((article) => article.slug === slug));

    if (missingNodes.length > 0 || staleNodes.length > 0) {
      failures.push(
        `Kubernetes concept/practice/reference 분류 불일치 (미분류=${missingNodes.join(",") || "없음"}; 공개 경로 없음=${staleNodes.join(",") || "없음"})`,
      );
    }

    for (const article of publicKubernetesArticles) {
      const node = nodeBySlug.get(article.slug);
      if (!node) continue;
      const group = groupById.get(node.group);
      if (!group) {
        failures.push(`Kubernetes ${article.slug}: 존재하지 않는 부모 영역 (${node.group})`);
        continue;
      }
      if (article.subcategory !== group.slug) {
        failures.push(
          `Kubernetes ${article.slug}: catalog 영역(${article.subcategory})과 학습 지도 영역(${group.slug})이 다릅니다.`,
        );
      }
      if (strict && node.reviewStatus !== "reviewed") {
        failures.push(`Kubernetes ${article.slug}: 공개 경로 검토 상태가 ${node.reviewStatus}입니다.`);
      }
      if (node.track === "concept" && node.id !== "map" && node.parent !== "map") {
        failures.push(`Kubernetes ${article.slug}: 개념 글의 직속 부모 지도가 없습니다.`);
      }
      if (node.track === "practice") {
        if (!node.conceptAnchors || node.conceptAnchors.length === 0) {
          failures.push(`Kubernetes ${article.slug}: 실무 글의 개념 anchor가 없습니다.`);
        }
        for (const conceptAnchor of node.conceptAnchors ?? []) {
          if (!conceptAnchor.href.includes("#")) {
            failures.push(`Kubernetes ${article.slug}: 절 anchor가 아닌 링크 (${conceptAnchor.href})`);
          }
          if (!sourceContainsAnchor(conceptAnchor.href)) {
            failures.push(`Kubernetes ${article.slug}: 실제 본문에 없는 개념 anchor (${conceptAnchor.href})`);
          }
          if (!conceptAnchor.node) continue;
          const anchor = KUBERNETES_LEARNING_NODES.find((candidate) => candidate.id === conceptAnchor.node);
          if (!anchor || anchor.track !== "concept") {
            failures.push(`Kubernetes ${article.slug}: 잘못된 개념 anchor (${conceptAnchor.node})`);
          }
        }
      }
    }
  }

  for (const category of categories) {
    const listedSubcategories = sortSubcategoriesForReading(
      category,
      category.subcategories,
    );
    const path = CATEGORY_READING_PATHS[category.slug];
    if (path) {
      const descendantsBySubcategory = indexSubcategoryDescendants(
        category.subcategories,
      );
      const duplicateFeatured = path.featuredArticles.filter(
        (slug, index) => path.featuredArticles.indexOf(slug) !== index,
      );
      if (duplicateFeatured.length > 0) {
        failures.push(
          `${category.slug}: featured article 중복 (${[...new Set(duplicateFeatured)].join(", ")})`,
        );
      }
      const articleBySlug = new Map(
        category.articles.map((article) => [article.slug, article]),
      );
      for (const slug of path.featuredArticles) {
        const article = articleBySlug.get(slug);
        if (!article) {
          failures.push(`${category.slug}: 존재하지 않는 featured article (${slug})`);
          continue;
        }
        const hasStage = path.stages.some((stage) =>
          stage.subcategories.some(
            (subcategory) => {
              const descendants = descendantsBySubcategory.get(subcategory);
              return (
                descendants?.has(article.subcategory) ||
                article.subcategory === subcategory ||
                article.subcategory.startsWith(`${subcategory}-`)
              );
            },
          ),
        );
        if (!hasStage) {
          failures.push(
            `${category.slug}: featured article의 읽기 단계가 없습니다 (${slug} → ${article.subcategory})`,
          );
        }
      }
      const stageBySlug = new Map();
      path.stages.forEach((stage, index) => {
        stage.subcategories.forEach((slug) => stageBySlug.set(slug, index));
      });
      let previousStage = -1;
      for (const subcategory of listedSubcategories) {
        const stage = stageBySlug.get(subcategory.slug);
        if (stage === undefined) continue;
        if (stage < previousStage) {
          failures.push(
            `${category.slug}: 상위 subcategory가 reading path 역순입니다 (${subcategory.slug})`,
          );
        }
        previousStage = stage;
      }
    }

    for (const subcategory of flattenSubcategories(category.subcategories)) {
      const articles = getDirectArticlesInSubcategory(category, subcategory);
      if (articles.length < 2) continue;
      listCount += 1;
      const diagnostics = getArticleReadingOrderDiagnostics(category, articles);
      dependencyCount += Object.values(diagnostics.dependencies).reduce(
        (sum, dependencies) => sum + dependencies.length,
        0,
      );
      if (diagnostics.cycleRoutes.length > 0) {
        failures.push(
          `${category.slug}/${subcategory.slug}: prerequisite cycle (${diagnostics.cycleRoutes.join(", ")})`,
        );
      }
      const position = new Map(
        diagnostics.orderedRoutes.map((route, index) => [route, index]),
      );
      const declaredStart = articles.find((article) =>
        isDeclaredSubcategoryStart(category.slug, article),
      );
      if (
        declaredStart &&
        diagnostics.orderedRoutes[0] !==
          `${category.slug}/${declaredStart.slug}`
      ) {
        failures.push(
          `${category.slug}/${subcategory.slug}: 시작 글이 첫 번째가 아닙니다 (${declaredStart.slug})`,
        );
      }
      const curriculum = SUBCATEGORY_ARTICLE_CURRICULA[subcategory.slug];
      if (curriculum) {
        const duplicateSlugs = curriculum.filter(
          (slug, index) => curriculum.indexOf(slug) !== index,
        );
        if (duplicateSlugs.length > 0) {
          failures.push(
            `${category.slug}/${subcategory.slug}: curriculum 중복 (${[...new Set(duplicateSlugs)].join(", ")})`,
          );
        }
        const articleSlugs = new Set(articles.map((article) => article.slug));
        const stale = curriculum.filter((slug) => !articleSlugs.has(slug));
        const missing = articles
          .map((article) => article.slug)
          .filter((slug) => !curriculum.includes(slug));
        if (stale.length > 0 || missing.length > 0) {
          failures.push(
            `${category.slug}/${subcategory.slug}: curriculum coverage 불일치 (stale=${stale.join(",") || "없음"}; missing=${missing.join(",") || "없음"})`,
          );
        }
        let previous = -1;
        for (const slug of curriculum) {
          const current = position.get(`${category.slug}/${slug}`);
          if (current === undefined) continue;
          if (current < previous) {
            failures.push(
              `${category.slug}/${subcategory.slug}: 명시한 curriculum 역순 (${slug})`,
            );
          }
          previous = current;
        }
      }
      const featured = CATEGORY_READING_PATHS[category.slug]?.featuredArticles ?? [];
      const featuredRank = new Map(featured.map((slug, index) => [slug, index]));
      if (articles.every((article) => featuredRank.has(article.slug))) {
        let previous = -1;
        for (const route of diagnostics.orderedRoutes) {
          const slug = route.slice(category.slug.length + 1);
          const current = featuredRank.get(slug);
          if (current === undefined) continue;
          if (current < previous) {
            failures.push(
              `${category.slug}/${subcategory.slug}: category featured curriculum 역순 (${slug})`,
            );
          }
          previous = current;
        }
      }
      for (const [route, dependencies] of Object.entries(
        diagnostics.dependencies,
      )) {
        for (const dependency of dependencies) {
          if ((position.get(dependency) ?? -1) >= (position.get(route) ?? -1)) {
            failures.push(`${dependency}가 dependent ${route}보다 뒤에 있습니다.`);
          }
        }
      }
    }
  }

  // 서랍 계층·깊이 원장(article-reading-stages.ts) 검사.
  // 평평한 순서의 누락·중복·역순은 위의 curriculum 검사가 이미 봅니다(순서는 이 원장에서 파생).
  const {
    SUBCATEGORY_READING_STAGES,
    BACKBONE_OPEN_PREREQUISITES,
  } = await server.ssrLoadModule("/src/content/article-reading-stages.ts");
  const curriculaSource = fs.readFileSync(
    "src/content/article-reading-curricula.ts",
    "utf8",
  );
  const { ARTICLE_LEARNING } = await server.ssrLoadModule(
    "/src/content/article-learning.ts",
  );
  const conceptOwner = new Map();
  for (const [route, contract] of Object.entries(ARTICLE_LEARNING)) {
    for (const concept of contract.introducedHere) {
      if (!conceptOwner.has(concept.id)) conceptOwner.set(concept.id, route);
    }
  }
  const publicRoutes = new Set(
    categories.flatMap((category) =>
      category.articles.map((article) => `${category.slug}/${article.slug}`),
    ),
  );
  const categoryOfSubcategory = new Map();
  for (const category of categories) {
    for (const subcategory of flattenSubcategories(category.subcategories)) {
      categoryOfSubcategory.set(subcategory.slug, category);
    }
  }
  const depthValues = new Set(["backbone", "branch", "reference"]);
  const kindValues = new Set(["practice", "why", "cases"]);
  const entryStatusValues = new Set(["sufficient", "partial", "none"]);
  const openKey = (item) =>
    `${item.subcategory}|${item.article}|${item.concept}|${item.owner}`;
  const declaredOpen = new Map(
    BACKBONE_OPEN_PREREQUISITES.map((item) => [openKey(item), item]),
  );
  if (declaredOpen.size !== BACKBONE_OPEN_PREREQUISITES.length) {
    failures.push("서랍 계층: BACKBONE_OPEN_PREREQUISITES에 같은 항목이 두 번 있습니다.");
  }
  const foundOpen = new Set();
  const backwardLinks = [];

  for (const [subcategorySlug, hierarchy] of Object.entries(
    SUBCATEGORY_READING_STAGES,
  )) {
    stagedDrawerCount += 1;
    const where = `서랍 계층 ${subcategorySlug}`;
    const category = categoryOfSubcategory.get(subcategorySlug);
    if (!category) {
      failures.push(`${where}: 존재하지 않는 subcategory입니다.`);
      continue;
    }
    if (new RegExp(`^  "${subcategorySlug}": \\[`, "m").test(curriculaSource)) {
      failures.push(
        `${where}: article-reading-curricula.ts에도 순서가 적혀 있습니다. 원장은 article-reading-stages.ts 하나여야 합니다.`,
      );
    }
    const stages = hierarchy.stages;
    const stageLimit = stages.reduce((sum, stage) => sum + stage.articles.length, 0) > 40 ? 7 : 6;
    if (stages.length < 3 || stages.length > stageLimit) {
      failures.push(
        `${where}: 단계 수 ${stages.length}개 (3~${stageLimit}개여야 합니다. 7개는 40편이 넘는 서랍만)`,
      );
    }
    const stageIds = stages.map((stage) => stage.id);
    if (new Set(stageIds).size !== stageIds.length) {
      failures.push(`${where}: 단계 id 중복`);
    }
    const entry = hierarchy.practiceEntry;
    if (!entry || !entryStatusValues.has(entry.status) || (entry.note ?? "").trim().length < 20) {
      failures.push(`${where}: practiceEntry의 status 또는 20자 이상 note가 없습니다.`);
    }
    for (const link of entry?.links ?? []) {
      if (!publicRoutes.has(`${link.category}/${link.slug}`)) {
        failures.push(`${where}: 실무 진입 링크가 공개 글이 아닙니다 (${link.category}/${link.slug})`);
      }
      if (!(link.label ?? "").trim()) {
        failures.push(`${where}: 실무 진입 링크에 label이 없습니다 (${link.slug})`);
      }
    }
    const hasPracticeStage = stages.some((stage) => stage.kind === "practice");
    if (entry?.status === "none") {
      if (hasPracticeStage) {
        failures.push(`${where}: 실무 진입 글이 없다고 적었는데 실무 단계가 있습니다.`);
      }
      if ((entry.links ?? []).length === 0) {
        failures.push(
          `${where}: 실무 글이 없는 서랍은 어떤 장면에서 들어오는지 다른 서랍 글 링크가 하나 이상 필요합니다.`,
        );
      }
    } else if (stages[0]?.kind !== "practice") {
      failures.push(
        `${where}: 첫 단계가 실무 장면이 아닙니다. 실무 글이 없으면 practiceEntry.status를 "none"으로 두고 진입 링크를 적습니다.`,
      );
    }

    const flat = [];
    const depthBySlug = new Map();
    for (const stage of stages) {
      const stageWhere = `${where} · ${stage.id}`;
      if (!kindValues.has(stage.kind)) {
        failures.push(`${stageWhere}: 알 수 없는 단계 종류 (${stage.kind})`);
      }
      if (!(stage.title ?? "").trim()) failures.push(`${stageWhere}: 단계 제목이 없습니다.`);
      const question = (stage.question ?? "").trim();
      if (question.length < 10 || !question.endsWith("?") || question.includes("\n")) {
        failures.push(`${stageWhere}: 단계 질문은 물음표로 끝나는 한 줄이어야 합니다.`);
      }
      if (stage.articles.length === 0) failures.push(`${stageWhere}: 글이 없는 단계입니다.`);
      for (const article of stage.articles) {
        flat.push(article.slug);
        depthBySlug.set(article.slug, article.depth);
        if (!depthValues.has(article.depth)) {
          failures.push(`${stageWhere}: 알 수 없는 깊이 (${article.slug} → ${article.depth})`);
        }
        if (article.depth === "backbone" && (article.reason ?? "").trim().length < 10) {
          failures.push(`${stageWhere}: 뼈대 글에 선정 근거 한 줄이 없습니다 (${article.slug})`);
        }
        if (article.depth === "backbone" && stage.kind === "cases") {
          failures.push(`${stageWhere}: 사례·참조 단계에는 뼈대 글을 둘 수 없습니다 (${article.slug})`);
        }
        if (article.neededOnly && (stage.kind !== "practice" || article.depth !== "backbone")) {
          failures.push(
            `${stageWhere}: "필요한 만큼만" 표시는 실무 단계의 뼈대 글에만 씁니다 (${article.slug})`,
          );
        }
      }
    }
    const backboneSlugs = flat.filter((slug) => depthBySlug.get(slug) === "backbone");
    backboneCount += backboneSlugs.length;
    if (backboneSlugs.length === 0 || backboneSlugs.length > 10) {
      failures.push(`${where}: 뼈대 ${backboneSlugs.length}편 (1~10편이어야 합니다)`);
    }
    const neededOnlyCount = stages
      .flatMap((stage) => stage.articles)
      .filter((article) => article.neededOnly).length;
    if (neededOnlyCount > 2) {
      failures.push(`${where}: "필요한 만큼만" 글이 ${neededOnlyCount}편입니다 (2편 이하).`);
    }

    // 뼈대 닫힘: 뼈대 글이 요구하는 서랍 안 선행 개념은 앞선 뼈대 글이 소유해야 합니다.
    const position = new Map(flat.map((slug, index) => [slug, index]));
    for (const slug of flat) {
      const route = `${category.slug}/${slug}`;
      for (const concept of ARTICLE_LEARNING[route]?.assumedKnowledge ?? []) {
        const ownerRoute = conceptOwner.get(concept.id);
        if (!ownerRoute || ownerRoute === route) continue;
        const [ownerCategory, ownerSlug] = ownerRoute.split("/");
        if (ownerCategory !== category.slug || !position.has(ownerSlug)) continue;
        const ownerLater = position.get(ownerSlug) > position.get(slug);
        if (ownerLater) {
          backwardLinks.push(
            `${subcategorySlug}: ${slug} ← ${concept.id} (${ownerSlug}, 뒤에 있음)`,
          );
        }
        if (depthBySlug.get(slug) !== "backbone") continue;
        if (depthBySlug.get(ownerSlug) === "backbone" && !ownerLater) continue;
        const key = openKey({
          subcategory: subcategorySlug,
          article: slug,
          concept: concept.id,
          owner: ownerSlug,
        });
        foundOpen.add(key);
        const declared = declaredOpen.get(key);
        const ownerState = `${ownerSlug}: ${depthBySlug.get(ownerSlug)}${ownerLater ? ", 뒤에 있음" : ""}`;
        if (!declared) {
          failures.push(
            `${where}: 뼈대 글 ${slug}의 선행 개념 ${concept.id}가 뼈대 안에서 닫히지 않습니다 (${ownerState}). 소유 글을 앞선 뼈대로 올리거나 BACKBONE_OPEN_PREREQUISITES에 이유를 적습니다.`,
          );
        } else if ((declared.reason ?? "").trim().length < 20) {
          failures.push(`${where}: 열린 뼈대 선행 ${slug} ← ${concept.id}에 20자 이상 이유가 없습니다.`);
        } else {
          openBackbone.push(`${subcategorySlug}: ${slug} ← ${concept.id} (${ownerState})`);
        }
      }
    }
  }
  for (const [key, item] of declaredOpen) {
    if (!foundOpen.has(key)) {
      failures.push(
        `서랍 계층 ${item.subcategory}: BACKBONE_OPEN_PREREQUISITES의 ${item.article} ← ${item.concept} (${item.owner})는 더 이상 열려 있지 않습니다. 항목을 지웁니다.`,
      );
    }
  }
  stageBackwardLinks.push(...backwardLinks);
} finally {
  await server.close();
}

console.log(
  `읽기 순서 검사: ${listCount}개 article listing · ${dependencyCount}개 prerequisite edge`,
);
console.log(
  `서랍 계층 검사: ${stagedDrawerCount}개 서랍 · 뼈대 ${backboneCount}편 · 닫히지 않은 뼈대 선행 ${openBackbone.length}건(명시 목록) · 링크로만 남긴 역방향 선행 ${stageBackwardLinks.length}건`,
);
if (process.argv.includes("--verbose") || process.argv.includes("--stages")) {
  openBackbone.forEach((line) => console.log(`  열린 뼈대 선행 · ${line}`));
  stageBackwardLinks.forEach((line) => console.log(`  역방향 링크 · ${line}`));
}
if (failures.length > 0) {
  failures.forEach((failure) => console.error(`- ${failure}`));
  if (strict) process.exitCode = 1;
} else {
  console.log("읽기 순서 검사 통과");
}
