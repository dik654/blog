import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: backfill(6절). 유효 기간(validTo)을 더한 뒤 채우기 전에 필수로 걸면 기존 조건 3건이 전부 위반이 되고,
 * 채운 뒤에 검사하고 마지막에 질의를 켜는 순서. 3건은 예제 허브의 공급 조건 세 건(S-203, S-311, S-402)입니다.
 */
const OLD = (x: number, y: number, w?: number): ShortNode => ({ id: "old", label: "옛 조건 3건", role: "validTo 없음", x, y, w, tone: "store" });
const RULE: ShortNode = { id: "rule", label: "필수 검사", role: "minCount 1", x: C[1], y: R[0] };

export const SCHEMA_BACKFILL_ORDER_SHORT: ShortExplainerSpec = {
  id: "schema-backfill-order",
  tag: "스키마 변경 · 채우는 순서",
  question: "새 속성을 필수로 걸기 전에 무엇을 먼저 해야 할까?",
  scenes: [
    {
      label: "추가",
      title: "새 속성은 옛 행에 빈 칸으로 붙습니다",
      subtitle: "기존 조건 3건에는 값이 없습니다",
      diagram: {
        nodes: [OLD(C[0], R[0], 284), { id: "new", label: "새 속성", role: "validTo 추가", x: C[0], y: R[1], w: 284, tone: "accent" }],
        edges: [{ from: "new", to: "old", label: "추가", labelSide: "flip" }],
        highlight: ["new"],
      },
      takeaway: "옛 조건 **3건**은 빈 칸입니다",
      narration: "공급 조건에 새 속성 validTo를 더하면 이미 있던 옛 조건 3건은 이 속성에 값이 없는 채로 남습니다.",
      mentions: ["옛 조건 3건", "새 속성"],
    },
    {
      label: "필수",
      title: "채우기 전에 필수로 걸면 전부 막힙니다",
      subtitle: "기존 데이터가 한꺼번에 위반입니다",
      diagram: {
        nodes: [OLD(C[0], R[0]), RULE, { id: "res", label: "위반 3건", role: "전부 막힘", x: C[0], y: R[1], tone: "warn" }],
        edges: [{ from: "rule", to: "old" }, { from: "old", to: "res" }],
        highlight: ["rule", "res"],
      },
      takeaway: "세 건이 **모두** 위반입니다",
      narration: "필수 검사를 먼저 걸었더니 옛 조건 3건이 모두 걸려 위반 3건이 나오고, 데이터가 막힙니다.",
      mentions: ["필수 검사", "위반 3건"],
    },
    {
      label: "백필",
      title: "먼저 원천 문서로 값을 채웁니다",
      subtitle: "빈 칸의 뜻을 확인하고 채웁니다",
      diagram: {
        nodes: [OLD(C[0], R[0]), RULE, { id: "fill", label: "백필", role: "원천 문서로 채움", x: C[0], y: R[1], tone: "accent" }, { id: "res", label: "위반 3건", role: "아직 그대로", x: C[1], y: R[1], tone: "warn" }],
        edges: [{ from: "fill", to: "old" }, { from: "rule", to: "res", dashed: true }],
        highlight: ["fill"],
      },
      takeaway: "검사보다 **채우기**가 먼저입니다",
      narration: "계약 문서에서 유효 기간을 확인해 옛 조건 3건에 백필합니다. 먼 날짜를 지어 채우면 만료 없음이라는 새 뜻이 생기니 조심합니다.",
      mentions: ["백필", "옛 조건 3건"],
    },
    {
      label: "통과",
      title: "채운 뒤 검사하면 통과합니다",
      subtitle: "이때 필수로 올려도 안전합니다",
      diagram: {
        nodes: [OLD(C[0], R[0]), RULE, { id: "fill", label: "백필", role: "원천 문서로 채움", x: C[0], y: R[1], tone: "accent" }, { id: "ok", label: "위반 0건", role: "검사 통과", x: C[1], y: R[1], tone: "store" }],
        edges: [{ from: "fill", to: "old" }, { from: "rule", to: "ok" }],
        highlight: ["ok"],
      },
      takeaway: "위반이 **0건**이 됩니다",
      narration: "백필을 마친 뒤 필수 검사를 다시 돌리면 위반 0건입니다. 걱정되면 먼저 경고로 걸어 두고 올리는 방법도 있습니다.",
      mentions: ["필수 검사", "위반 0건"],
    },
    {
      label: "질의",
      title: "마지막에 새 질의를 켭니다",
      subtitle: "만료된 조건은 이때부터 빠집니다",
      diagram: {
        nodes: [OLD(C[0], R[0]), RULE, { id: "ok", label: "위반 0건", role: "검사 통과", x: C[1], y: R[1], tone: "store" }, { id: "q", label: "새 질의", role: "맨 마지막에 켬", x: C[0], y: R[1], tone: "accent" }],
        edges: [{ from: "ok", to: "q" }, { from: "rule", to: "ok" }],
        highlight: ["q"],
      },
      takeaway: "질의는 **맨 마지막**에 바꿉니다",
      narration: "위반 0건을 확인한 뒤에야 오늘보다 이른 validTo를 거르는 새 질의를 켭니다. 순서가 거꾸로면 결과가 전부 사라집니다.",
      mentions: ["새 질의", "위반 0건"],
    },
  ],
};
