import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(H 두 번이 원래대로인 이유). 0에서 시작해 H를 두 번 건다.
 * 첫 H 뒤 진폭 0.71씩, 둘째 H에서 각 경로의 진폭은 0.71 × 0.71 = 0.5이고 H의 (1,1) 칸만 부호가 −다.
 * 끝 1로 가는 두 경로는 +0.5와 −0.5라 합이 0, 끝 0으로 가는 두 경로는 +0.5와 +0.5라 합이 1.
 * 상자는 처음부터 다섯 개를 모두 두고 장면마다 색과 선만 바꾼다.
 */

const START = (tone: ShortNode["tone"]): ShortNode => ({ id: "start", label: "시작 0", role: "진폭 1", x: C[0], y: R[0], tone });
const MID0 = (tone: ShortNode["tone"]): ShortNode => ({ id: "mid0", label: "중간 0", role: "진폭 0.71", x: C[0], y: R[1], tone });
const MID1 = (tone: ShortNode["tone"]): ShortNode => ({ id: "mid1", label: "중간 1", role: "진폭 0.71", x: C[1], y: R[1], tone });
const END0 = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "end0", label: "끝 0", role, x: C[0], y: R[2], tone });
const END1 = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "end1", label: "끝 1", role, x: C[1], y: R[2], tone });

const FIRST = [{ from: "start", to: "mid0" }, { from: "start", to: "mid1" }] as const;
const SECOND = [
  { from: "mid0", to: "end0" },
  { from: "mid0", to: "end1" },
  { from: "mid1", to: "end0" },
  { from: "mid1", to: "end1", dashed: true },
] as const;

export const INTERFERENCE_PATHS_SHORT: ShortExplainerSpec = {
  id: "quantum-interference-paths",
  tag: "간섭 · 경로가 지워지는 장면",
  question: "H를 두 번 걸면 왜 0으로 돌아올까?",
  scenes: [
    {
      label: "갈라짐",
      title: "H를 한 번 걸면 0에서 두 갈래로 갈라집니다",
      subtitle: "두 갈래의 진폭은 0.71씩",
      diagram: {
        nodes: [START("accent"), MID0("accent"), MID1("accent"), END0("아직", "muted"), END1("아직", "muted")],
        edges: [...FIRST],
        pulses: [{ from: "start", to: "mid0", kind: "payload" }, { from: "start", to: "mid1", kind: "payload" }],
        highlight: ["mid0", "mid1"],
      },
      takeaway: "시작 0이 **두 갈래**로 갈라집니다",
      narration: "시작 0에서 H를 한 번 걸면 중간 0과 중간 1이 각각 진폭 0.71을 받습니다. 아직 아무것도 재지 않았습니다.",
      mentions: ["시작 0", "중간 0", "중간 1"],
    },
    {
      label: "네 경로",
      title: "H를 다시 걸면 경로가 네 개가 됩니다",
      subtitle: "갈래마다 다시 둘로 갈라집니다",
      diagram: {
        nodes: [START("muted"), MID0("base"), MID1("base"), END0("두 경로가 도착", "accent"), END1("두 경로가 도착", "accent")],
        edges: [...FIRST, ...SECOND],
        pulses: [{ from: "mid0", to: "end0", kind: "payload" }, { from: "mid1", to: "end1", kind: "payload", delay: 0.4 }],
        highlight: ["end0", "end1"],
      },
      takeaway: "도착점마다 **경로가 둘**씩 모입니다",
      narration: "중간 0과 중간 1이 다시 H를 받으면 끝 0과 끝 1로 가는 경로가 둘씩 모두 네 개입니다. 각 경로의 진폭은 0.71 곱하기 0.71로 크기 0.5입니다.",
      mentions: ["끝 0", "끝 1", "중간 0"],
    },
    {
      label: "부호",
      title: "끝 1로 가는 두 경로는 부호가 반대입니다",
      subtitle: "H에서 1에서 1로 가는 길만 −입니다",
      diagram: {
        nodes: [START("muted"), MID0("muted"), MID1("muted"), END0("두 경로가 도착", "muted"), END1("+0.5와 −0.5", "warn")],
        edges: [...FIRST, ...SECOND],
        marks: [{ x: 222, y: 40, text: "점선 = −", tone: "warn", anchor: "middle" }],
        highlight: ["end1"],
      },
      takeaway: "끝 1로 가는 두 경로는 **부호가 반대**입니다",
      narration: "중간 0을 거쳐 끝 1로 가는 경로는 +0.5이고 중간 1을 거쳐 끝 1로 가는 경로는 점선으로 그린 −0.5입니다. 같은 도착점의 두 진폭이 서로 반대 부호입니다.",
      mentions: ["끝 1", "중간 0", "중간 1"],
    },
    {
      label: "상쇄",
      title: "한 도착점의 진폭은 경로를 모두 더해 얻습니다",
      subtitle: "+0.5 더하기 −0.5는 0",
      diagram: {
        nodes: [START("muted"), MID0("muted"), MID1("muted"), END0("두 경로가 도착", "muted"), END1("합 0, 사라짐", "warn")],
        edges: [...FIRST, ...SECOND],
        marks: [{ x: 222, y: 40, text: "확률 0", tone: "warn", anchor: "middle" }],
        highlight: ["end1"],
      },
      takeaway: "두 진폭이 더해져 0이 되어 **지워집니다**",
      narration: "끝 1의 진폭은 +0.5와 −0.5를 더한 0입니다. 확률은 진폭의 제곱이라 끝 1은 절대 나오지 않습니다.",
      mentions: ["끝 1"],
    },
    {
      label: "남음",
      title: "끝 0으로 가는 두 경로는 같은 방향이라 합쳐집니다",
      subtitle: "+0.5 더하기 +0.5는 1",
      diagram: {
        nodes: [START("muted"), MID0("muted"), MID1("muted"), END0("합 1, 항상 나옴", "accent"), END1("합 0, 사라짐", "muted")],
        edges: [...FIRST, ...SECOND],
        marks: [{ x: 222, y: 40, text: "확률 1", tone: "accent", anchor: "middle" }],
        highlight: ["end0"],
      },
      takeaway: "끝 0만 **남아** 항상 0이 나옵니다",
      narration: "끝 0으로 가는 두 경로는 둘 다 +0.5라 합이 1이 됩니다. 두 번의 H가 원래대로 돌아오는 것은 오답으로 가는 길이 지워지고 정답으로 가는 길이 겹치기 때문입니다.",
      mentions: ["끝 0"],
    },
  ],
};
