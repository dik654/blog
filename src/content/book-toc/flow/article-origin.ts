import { layoutShortDiagram, nodeSize } from "../../../components/viz/short-explainer-layout.ts";
import type { ShortExplainerSpec } from "../../../components/viz/short-explainer-types.ts";
import { CHAPTER_BRANCHES } from "./ai/chapter-branches.ts";
import { CLOUD_CHAPTER_BRANCHES } from "./cloud/chapter-branches.ts";
import { BOOK_BRANCHES } from "./branches.ts";
import type { BookFlowEntry } from "./types.ts";

/** 점선 끝의 칸과 그 위에 적힌 이름을 함께 찾는다. 한 이름이 여러 글을 묶으면 글별 이름을 쓴다. */
export function findBranchBox(book: string, chapter: string, slug: string) {
  if (book === "ai") {
    const group = CHAPTER_BRANCHES[chapter as keyof typeof CHAPTER_BRANCHES];
    const box = group?.branches.find(item => item.articles.some(([article]) => article === slug));
    if (!box) return;
    const name = box.articles.every(([, label]) => label)
      ? box.articles.find(([article]) => article === slug)?.[1]
      : undefined;
    return { id: box.id, name };
  }
  if (book === "cloud") {
    const boxes = CLOUD_CHAPTER_BRANCHES[chapter as keyof typeof CLOUD_CHAPTER_BRANCHES];
    const box = boxes?.find(item => item.article === slug);
    if (box) return { id: box.id, name: box.name };
  }
}

/** 곁가지 추가로 위치가 바뀐 상자도 장에 실제로 그려진 좌표와 크기를 쓴다. */
function chapterStart(chapter: BookFlowEntry, book: string, route: string) {
  const branch = BOOK_BRANCHES[route];
  const parent = branch?.parent ?? route;
  const index = chapter.scenes.findIndex(({ target }) =>
    target !== null && (target.includes("/") ? target : book + "/" + target) === parent,
  );
  const diagram = chapter.spec.scenes[index]?.diagram;
  if (!diagram) return;
  const scene = chapter.scenes[index];
  const boxId = branch ? findBranchBox(book, chapter.id, route.split("/")[1])?.id : scene.originNode;
  if (branch && !boxId) return;
  const matches = diagram.nodes.filter((node) => boxId ? node.id === boxId : node.label === scene.position?.label);
  const boxes = boxId || matches.length === 1
    ? matches
    : diagram.nodes.filter((node) => diagram.highlight?.includes(node.id));
  if (boxes.length !== 1) return;
  const node = boxes[0];
  // 본문 글은 장에서 켜진 칸을 확대한다. 곁가지는 점선으로 연결한 별도 칸에서 시작한다.
  if (!branch && !diagram.highlight?.includes(node.id)) return;
  return { index, diagram, node, branch };
}

export function chapterOrigin(chapter: BookFlowEntry, book: string, route: string) {
  const start = chapterStart(chapter, book, route);
  if (!start) return;
  const { diagram, node } = start;
  const { w, h } = nodeSize(node);
  return { x: node.x + w / 2, y: node.y + h / 2, sourceView: layoutShortDiagram(diagram).view };
}

/** 첫 확대만 장에 맞춘다. 글 안에서 다른 그림으로 확대하는 장면은 그대로 둔다. */
export function withChapterOrigin(spec: ShortExplainerSpec, chapter: BookFlowEntry, book: string, route: string): ShortExplainerSpec {
  const [first, ...rest] = spec.scenes;
  const start = chapterOrigin(chapter, book, route);
  if (!first || !start) return spec;
  const { sourceView, ...origin } = start;
  const prior = first.diagram.zoom;
  const path = prior?.path ?? [chapter.spec.tag, BOOK_BRANCHES[route]?.position.label ?? spec.tag];
  const diagram = { ...first.diagram, zoom: { path, origin, sourceView } };
  return { ...spec, scenes: [{ ...first, diagram }, ...rest] };
}

/** 읽던 글에서 목차를 열 때도 확대를 시작한 같은 칸이 보인다. 공유 원장은 고치지 않는다. */
export function chapterFromArticle(chapter: BookFlowEntry, book: string, route: string) {
  const start = chapterStart(chapter, book, route);
  if (!start) return;
  const { index, branch, node, diagram } = start;
  if (!branch) return { index, entry: chapter };
  const selected = {
    ...diagram,
    highlight: [...new Set([...(diagram.highlight ?? []), node.id])],
    nodes: diagram.nodes.map(item => item.id === node.id ? { ...item, tone: "accent" as const } : item),
  };
  const scenes = chapter.spec.scenes.map((item, i) => i === index ? { ...item, diagram: selected } : item);
  return { index, entry: { ...chapter, spec: { ...chapter.spec, scenes } } };
}
