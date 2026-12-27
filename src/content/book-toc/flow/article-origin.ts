import { layoutShortDiagram, nodeSize } from "../../../components/viz/short-explainer-layout.ts";
import type { ShortExplainerSpec } from "../../../components/viz/short-explainer-types.ts";
import { CHAPTER_BRANCHES } from "./ai/chapter-branches.ts";
import { CLOUD_CHAPTER_BRANCHES } from "./cloud/chapter-branches.ts";
import { BOOK_BRANCHES } from "./branches.ts";
import type { BookFlowEntry } from "./types.ts";

function branchNode(book: string, chapter: string, slug: string) {
  if (book === "ai") {
    const group = CHAPTER_BRANCHES[chapter as keyof typeof CHAPTER_BRANCHES];
    return group?.branches.find((box) => box.articles.some(([article]) => article === slug))?.id;
  }
  if (book === "cloud") {
    const boxes = CLOUD_CHAPTER_BRANCHES[chapter as keyof typeof CLOUD_CHAPTER_BRANCHES];
    return boxes?.find((box) => box.article === slug)?.id;
  }
}

/** 곁가지 추가로 위치가 바뀐 상자도 장에 실제로 그려진 좌표와 크기를 쓴다. */
export function chapterOrigin(chapter: BookFlowEntry, book: string, route: string) {
  const branch = BOOK_BRANCHES[route];
  const parent = branch?.parent ?? route;
  const index = chapter.scenes.findIndex(({ target }) =>
    target !== null && (target.includes("/") ? target : book + "/" + target) === parent,
  );
  const diagram = chapter.spec.scenes[index]?.diagram;
  if (!diagram) return;
  const scene = chapter.scenes[index];
  const boxId = branch ? branchNode(book, chapter.id, route.split("/")[1]) : scene.originNode;
  if (branch && !boxId) return;
  const matches = diagram.nodes.filter((node) => boxId ? node.id === boxId : node.label === scene.position?.label);
  const boxes = boxId || matches.length === 1
    ? matches
    : diagram.nodes.filter((node) => diagram.highlight?.includes(node.id));
  if (boxes.length !== 1) return;
  const node = boxes[0];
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
