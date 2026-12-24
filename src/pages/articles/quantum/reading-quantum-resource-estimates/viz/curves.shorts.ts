import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: deadline(X+Y>Z). 필요량은 내려오고 보유량은 올라가지만 만나는 해는 알 수 없다. 규칙은 X+Y>Z이면 늦었다.
 * 숫자(15년, 3년, 12년)는 모두 설명용 가정.
 */
export const CURVES_SHORT: ShortExplainerSpec = {
  id: "resource-two-curves",
  tag: "자원 추정",
  question: "필요량과 보유량이 만나는 해를 모르면 무엇을 기준으로 정할까?",
  scenes: [
    {
      label: "필요량",
      title: "필요량 곡선은 내려옵니다",
      subtitle: "설계가 바뀔 때마다",
      diagram: {
        nodes: [{ id: "need", label: "필요량", role: "추정서 수치", x: C[0], y: R[0], w: 284, tone: "accent" }],
        marks: [{ x: 144, y: 130, text: "2019 2,000만 → 2026 10만 미만(주장)", tone: "muted", anchor: "middle" }],
        highlight: ["need"],
      },
      takeaway: "**필요량**은 설계가 바뀔 때 내려옵니다",
      narration: "추정서의 필요 물리 큐비트는 2019년 2,000만에서 2026년 초 10만 미만이라는 주장까지 내려왔습니다.",
      mentions: ["필요량"],
    },
    {
      label: "보유량",
      title: "보유량 곡선은 올라갑니다",
      subtitle: "공개된 장치의 규모",
      diagram: {
        nodes: [
          { id: "need", label: "필요량", role: "추정서 수치", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "have", label: "보유량", role: "공개 장치 규모", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        highlight: ["have"],
      },
      takeaway: "**보유량**은 장치가 커지며 올라갑니다",
      narration: "공개된 장치의 논리 큐비트와 논리 오류는 조금씩 필요량 쪽으로 다가가고 있습니다.",
      mentions: ["보유량"],
    },
    {
      label: "만남",
      title: "두 곡선이 만나는 해는 모릅니다",
      subtitle: "방향만 알 수 있습니다",
      diagram: {
        nodes: [
          { id: "need", label: "필요량", role: "추정서 수치", x: C[0], y: R[0], tone: "muted" },
          { id: "have", label: "보유량", role: "공개 장치 규모", x: C[1], y: R[0], tone: "muted" },
          { id: "meet", label: "만나는 해", role: "알 수 없음", x: C[0], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "need", to: "meet", dashed: true }, { from: "have", to: "meet", dashed: true }],
        highlight: ["meet"],
      },
      takeaway: "**만나는 해**는 알 수 없습니다",
      narration: "두 곡선 모두 새 설계와 새 장치에 따라 움직이므로 만나는 해를 지금 맞힐 수 없습니다. 이 글은 연도를 말하지 않습니다.",
      mentions: ["만나는 해"],
    },
    {
      label: "전환",
      title: "그동안 전환에는 시간이 걸립니다",
      subtitle: "전환 기간 Y",
      diagram: {
        nodes: [
          { id: "meet", label: "만나는 해", role: "알 수 없음", x: C[0], y: R[1], tone: "muted" },
          { id: "y", label: "전환 기간 Y", role: "예: 3년(가정)", x: C[1], y: R[1], tone: "accent" },
          { id: "x", label: "비밀 기간 X", role: "예: 15년(가정)", x: C[1], y: R[2], tone: "accent" },
        ],
        highlight: ["y", "x"],
      },
      takeaway: "**비밀 기간 X**와 **전환 기간 Y**가 있습니다",
      narration: "자료가 비밀이어야 하는 기간 X와 옮기는 데 드는 기간 Y는 우리가 줄일 수 있는 값입니다. 가정으로 15년과 3년을 놓았습니다.",
      mentions: ["비밀 기간 X", "전환 기간 Y"],
    },
    {
      label: "부등식",
      title: "X+Y가 Z보다 크면 이미 늦었습니다",
      subtitle: "Z는 기계가 나올 때까지의 기간",
      diagram: {
        nodes: [
          { id: "x", label: "비밀 기간 X", role: "예: 15년(가정)", x: C[1], y: R[2], tone: "muted" },
          { id: "ineq", label: "X + Y > Z", role: "18 > 12이면 늦음", x: C[0], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "x", to: "ineq" }],
        marks: [{ x: 144, y: 240, text: "Z를 모르면 X와 Y가 큰 것부터", tone: "accent", anchor: "middle" }],
        highlight: ["ineq"],
      },
      takeaway: "**X + Y > Z**이면 이미 늦은 것입니다",
      narration: "X가 15년, Y가 3년이면 합이 18년이라 기계가 12년 뒤에 나온다면 6년 늦습니다. Z를 모르므로 X와 Y가 큰 것부터 옮깁니다.",
      mentions: ["X + Y > Z"],
    },
  ],
};
