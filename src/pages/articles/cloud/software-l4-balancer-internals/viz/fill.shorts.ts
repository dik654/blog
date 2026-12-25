import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });

/**
 * 본문 대응: maglev-table(표 7칸을 서버 A·B·C가 돌아가며 채우고 B를 빼기).
 * 숫자는 ../../software-l4-balancer-internals.tsx 머리 주석의 공유 숫자: 선호 순서 A 3,0,4,1,5,2,6 · B 0,2,4,6,1,3,5 · C 3,4,5,6,0,1,2.
 * 채운 표 칸 0~6 = B,A,B,A,C,C,A. B를 뺀 표 = A,A,A,A,C,C,C. 바뀐 칸은 0·2·6. 모두 설명용이다.
 */
export const MAGLEV_FILL_SHORT: ShortExplainerSpec = {
  id: "maglev-table-fill",
  tag: "소프트웨어 L4 분산기 · 해시 표",
  question: "서버 셋이 돌아가며 7칸을 채우면 표는 어떻게 되고, B를 빼면 몇 칸이 바뀔까?",
  scenes: [
    {
      label: "선호",
      title: "서버마다 칸을 좋아하는 순서가 있습니다",
      subtitle: "(시작 + 폭 × j) mod 7",
      diagram: {
        nodes: [
          row("a", "서버 A", "선호 3 0 4 1 5 2 6", 0),
          row("b", "서버 B", "선호 0 2 4 6 1 3 5", 1),
          row("c", "서버 C", "선호 3 4 5 6 0 1 2", 2),
          row("t", "해시 표", "빈 칸 7개 (0~6)", 3, "store"),
        ],
        edges: [{ from: "c", to: "t", dir: "none" }],
        highlight: ["t"],
      },
      takeaway: "서버마다 **선호 순서**로 칸 7개를 모두 지납니다",
      narration: "서버 A, 서버 B, 서버 C는 이름에서 얻은 시작 위치와 폭으로 칸 0~6을 저마다 다른 순서로 선호합니다. 해시 표는 아직 비어 있습니다.",
      mentions: ["서버 A", "서버 B", "서버 C", "해시 표"],
    },
    {
      label: "첫 순환",
      title: "차례대로 비어 있는 첫 선호 칸을 차지합니다",
      subtitle: "C가 좋아하는 3번은 A가 먼저 가져갔습니다",
      diagram: {
        nodes: [
          row("a", "서버 A", "3번 차지", 0, "accent"),
          row("b", "서버 B", "0번 차지", 1, "accent"),
          row("c", "서버 C", "3번은 찼음, 4번 차지", 2, "accent"),
          row("t", "해시 표", "0=B  3=A  4=C", 3, "store"),
        ],
        edges: [{ from: "c", to: "t", label: "4번" }],
        pulses: [{ from: "c", to: "t", kind: "payload" }],
        highlight: ["t"],
      },
      takeaway: "**서버 C**는 찬 칸을 건너뛰어 4번을 받습니다",
      narration: "서버 A가 3번, 서버 B가 0번을 가져가고, 서버 C는 첫 선호인 3번이 찼으니 다음 선호인 4번을 차지합니다.",
      mentions: ["서버 C", "서버 A", "서버 B"],
    },
    {
      label: "둘째 순환",
      title: "다시 한 칸씩, 찬 칸은 건너뜁니다",
      subtitle: "A는 0·4가 찼으니 1번",
      diagram: {
        nodes: [
          row("a", "서버 A", "0·4는 찼음, 1번 차지", 0, "accent"),
          row("b", "서버 B", "2번 차지", 1, "accent"),
          row("c", "서버 C", "5번 차지", 2, "accent"),
          row("t", "해시 표", "0=B 1=A 2=B 3=A 4=C 5=C", 3, "store"),
        ],
        edges: [{ from: "c", to: "t", label: "5번" }],
        pulses: [{ from: "c", to: "t", kind: "payload" }],
        highlight: ["t"],
      },
      takeaway: "일곱 칸 가운데 **여섯 칸**이 찼습니다",
      narration: "둘째 순환에서 서버 A는 1번, 서버 B는 2번, 서버 C는 5번을 차지해 해시 표는 6칸이 찼습니다.",
      mentions: ["서버 A", "서버 B", "서버 C", "해시 표"],
    },
    {
      label: "완성",
      title: "마지막 한 칸은 A가 가져가고 표가 끝납니다",
      subtitle: "B와 C의 차례는 오지 않습니다",
      diagram: {
        nodes: [
          row("a", "서버 A", "5·2는 찼음, 6번 차지", 0, "accent"),
          row("b", "서버 B", "2칸 (0, 2)", 1),
          row("c", "서버 C", "2칸 (4, 5)", 2),
          row("t", "해시 표", "B A B A C C A", 3, "store"),
        ],
        edges: [],
        highlight: ["t"],
      },
      takeaway: "**해시 표**는 A 3칸, B 2칸, C 2칸으로 찹니다",
      narration: "서버 A가 6번을 차지하면 칸 7개가 모두 차서 끝납니다. 해시 표는 B A B A C C A이고 서버마다 칸 수 차이가 하나 이하입니다.",
      mentions: ["서버 A", "해시 표"],
    },
    {
      label: "B 제거",
      title: "서버 B를 빼고 같은 규칙으로 다시 채웁니다",
      subtitle: "A와 C만 남습니다",
      diagram: {
        nodes: [
          row("a", "서버 A", "4칸 (0~3)", 0),
          row("b", "서버 B", "목록에서 뺌", 1, "warn"),
          row("c", "서버 C", "3칸 (4~6)", 2),
          row("t", "해시 표", "A A A A C C C", 3, "store"),
        ],
        edges: [{ from: "c", to: "t", dir: "none", dashed: true }],
        highlight: ["b"],
      },
      takeaway: "**서버 B**가 빠지면 표는 A 4칸, C 3칸이 됩니다",
      narration: "서버 B를 목록에서 빼고 서버 A와 C가 같은 규칙으로 다시 채우면 해시 표는 A A A A C C C가 됩니다.",
      mentions: ["서버 B", "해시 표"],
    },
    {
      label: "바뀐 칸",
      title: "바뀐 칸은 0·2·6, 일곱 칸 중 셋입니다",
      subtitle: "6번은 B와 상관없이 A에서 C로 갔습니다",
      diagram: {
        nodes: [
          row("a", "서버 A", "1·3은 그대로", 0),
          row("b", "서버 B", "0·2가 A로", 1, "warn"),
          row("c", "서버 C", "6번이 A에서 옴", 2, "warn"),
          row("t", "해시 표", "0 2 6번이 바뀜", 3, "accent"),
        ],
        edges: [{ from: "c", to: "t", dir: "none" }, { from: "b", to: "c", dir: "none", dashed: true }],
        highlight: ["t"],
      },
      takeaway: "B의 두 칸에 **한 칸이 더** 바뀌는 것이 대가입니다",
      narration: "서버 B가 가졌던 0번과 2번은 서버 A로 넘어가고, 서버 A의 6번은 서버 C로 넘어갑니다. 해시 표는 서버 A 4칸과 서버 C 3칸으로 고르게 남습니다.",
      mentions: ["서버 B", "서버 C", "서버 A", "해시 표"],
    },
  ],
};
