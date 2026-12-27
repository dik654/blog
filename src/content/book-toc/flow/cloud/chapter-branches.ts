import type { ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 흐름 그림의 곁가지 칸(Cloud 책의 더 읽기 글). AI 책의 flow/ai/chapter-branches.ts와 같은 방식이다.
 * 본편 칸과 장면 수는 그대로 두고, 모든 장면에 흐린 가지 칸을 점선으로 더한다.
 */
interface Branch {
  id: string;
  /** 글 slug */
  article: string;
  /** 가지 칸에 적는 짧은 이름 */
  name: string;
  x: number;
  y: number;
  /** 갈라지는 본편 칸의 상자 id */
  from: string;
}

export const CLOUD_CHAPTER_BRANCHES = {
  "servers-into-operation": [
    { id: "b1", article: "dc-network-equipment-field-guide", name: "장비 고르기", x: C[1], y: R[2], from: "a3" },
    { id: "b2", article: "optics-cabling-field-guide", name: "광·케이블", x: C[1], y: R[3], from: "a4" },
  ],
} as const satisfies Readonly<Record<string, readonly Branch[]>>;

/** 장 흐름의 장면 하나에 그 장의 가지 칸을 더한다. `scenes: [...].map(withBranches("..."))`처럼 쓴다. */
export function withBranches(chapterId: keyof typeof CLOUD_CHAPTER_BRANCHES) {
  const branches: readonly Branch[] = CLOUD_CHAPTER_BRANCHES[chapterId];
  return (scene: ShortScene): ShortScene => {
    const nodes = [...scene.diagram.nodes];
    const edges = [...(scene.diagram.edges ?? [])];
    for (const { id, name, x, y, from } of branches) {
      nodes.push({ id, label: name, role: "곁가지", x, y, tone: "muted" });
      edges.push({ from, to: id, dashed: true });
    }
    return { ...scene, diagram: { ...scene.diagram, nodes, edges } };
  };
}
