// 본문 대응: #names — 저역 통과 필터 · 로그 주파수 축 · 보드 선도
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];
function draw(cells: readonly Cell[], links: readonly (readonly [string, string])[], highlight: readonly string[]): ShortDiagram {
  return {
    nodes: cells.map(([id, label, role, col, row, tone]) => ({ id, label, role, tone, x: C[col], y: R[row] })),
    edges: links.map(([from, to]) => ({ from, to })),
    pulses: links.map(([from, to], i) => ({ from, to, kind: "payload" as const, delay: i * 0.35 })),
    highlight,
  };
}

export const BODE_NAMES_SPEC: ShortExplainerSpec = {
  id: "el-bode-name",
  tag: "이름",
  question: "이 그림을 뭐라고 부를까?",
  scenes: [
    {
      label: "통과",
      title: "느린 성분을 크게 남긴다",
      subtitle: "첫 번째 이름",
      diagram: draw([["keep", "느린 쪽 남김", "빠른 쪽 줄임", 0, 0], ["lp", "저역 통과", "필터", 1, 0, "accent"], ["ten", "가로 간격", "이름 없음", 0, 1, "muted"]], [["keep", "lp"]], ["lp"]),
      takeaway: "남기는 방향에 붙인 이름이 **저역 통과**다.",
      narration: "느린 쪽 남김을 저역 통과 필터라고 부른다.",
      mentions: ["느린 쪽 남김", "저역 통과"],
    },
    {
      label: "눈금",
      title: "열 배마다 일정한 거리",
      subtitle: "두 번째 이름",
      diagram: draw([["keep", "느린 쪽 남김", "빠른 쪽 줄임", 0, 0], ["lp", "저역 통과", "필터", 1, 0, "accent"], ["ten", "열 배 간격", "같은 거리", 0, 1], ["ax", "로그 축", "주파수 눈금", 1, 1, "accent"]], [["keep", "lp"], ["ten", "ax"]], ["ax"]),
      takeaway: "배수를 거리로 바꾼 가로축이 **로그 주파수 축**이다.",
      narration: "열 배 간격을 같은 거리에 놓는 눈금이 로그 축이다. 저역 통과의 여러 속도가 그 위에 놓인다.",
      mentions: ["열 배 간격", "로그 축", "저역 통과"],
    },
    {
      label: "선도",
      title: "크기와 각도를 나란히",
      subtitle: "세 번째 이름",
      diagram: draw([["ten", "열 배 간격", "같은 거리", 0, 1], ["ax", "로그 축", "주파수 눈금", 1, 1], ["mag", "크기 비·각도", "두 값", 0, 2, "store"], ["bd", "보드 선도", "두 곡선", 0, 3, "accent"]], [["ten", "ax"], ["mag", "bd"]], ["bd"]),
      takeaway: "로그 축 위의 두 곡선이 **보드 선도**다.",
      narration: "로그 축 위에 크기 비와 각도를 나란히 그린 그림을 보드 선도라고 부른다.",
      mentions: ["로그 축", "크기 비", "각도", "보드 선도"],
    },
  ],
};
