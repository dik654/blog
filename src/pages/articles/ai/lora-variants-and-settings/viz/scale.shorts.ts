import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(어댑터와 배율) → scale(√r 배율) → direction(크기와 방향).
 * 숫자: 배율 16 ÷ 8 = 2, 16 ÷ 64 = 0.25, 16 ÷ √64 = 2는 본문 1·2절의 손 계산(가정 α = 16).
 */
const W = (role: string): ShortNode => ({ id: "w", label: "기반 가중치", role, x: C[0], y: R[0], tone: "muted" });
const BA = (role: string): ShortNode => ({ id: "ba", label: "어댑터", role, x: C[1], y: R[0], tone: "accent" });
const OUT: ShortNode = { id: "out", label: "출력", role: "W와 더한 값", x: C[0], y: R[1] };
const SCALE = (label: string, role: string, tone: ShortNode["tone"] = "warn"): ShortNode => ({ id: "scale", label, role, x: C[1], y: R[1], tone });
const MAG: ShortNode = { id: "mag", label: "크기", role: "열마다 한 값", x: C[0], y: R[1], tone: "store" };
const DIR: ShortNode = { id: "dir", label: "방향", role: "길이 1 벡터", x: C[1], y: R[1], tone: "accent" };

export const SCALE_SHORT: ShortExplainerSpec = {
  id: "lora-scale-direction",
  tag: "LoRA 변형 한 판",
  question: "랭크를 바꿀 때 무엇을 같이 봐야 하고, 변형은 무엇을 바꿀까?",
  scenes: [
    {
      label: "어댑터",
      title: "얼린 가중치 옆에 작은 어댑터가 붙습니다",
      subtitle: "학습하는 것은 B와 A뿐입니다",
      diagram: {
        nodes: [W("얼려 둠"), BA("B와 A 학습")],
        edges: [{ from: "w", to: "ba", dir: "none", dashed: true }],
        marks: [
          { x: 144, y: 110, text: "B는 0에서 출발", tone: "base", anchor: "middle" },
          { x: 144, y: 140, text: "A는 작은 난수에서 출발", tone: "base", anchor: "middle" },
          { x: 144, y: 190, text: "처음에는 출력이 안 바뀜", tone: "muted", anchor: "middle" },
        ],
        highlight: ["ba"],
      },
      takeaway: "**기반 가중치**는 얼리고 **어댑터**만 학습합니다",
      narration: "기반 가중치는 얼려 두고 옆에 붙은 어댑터만 학습합니다.",
      mentions: ["기반 가중치", "어댑터"],
    },
    {
      label: "배율",
      title: "어댑터 값에는 배율이 곱해져서 더해집니다",
      subtitle: "알파를 랭크로 나눈 값이 기본입니다",
      diagram: {
        nodes: [W("얼려 둠"), BA("B와 A 학습"), OUT, SCALE("배율", "α ÷ r")],
        edges: [{ from: "ba", to: "scale" }, { from: "scale", to: "out" }, { from: "w", to: "out" }],
        pulses: [{ from: "ba", to: "scale", kind: "payload" }],
        highlight: ["scale", "out"],
      },
      takeaway: "어댑터는 **배율**을 곱한 뒤 **출력**에 더해집니다",
      narration: "어댑터가 만든 값은 배율을 곱한 뒤 기반 가중치의 출력에 더해집니다.",
      mentions: ["배율", "출력"],
    },
    {
      label: "랭크 키움",
      title: "랭크를 올리면 같은 알파에서 배율이 줄어듭니다",
      subtitle: "알파는 16으로 그대로입니다",
      diagram: {
        nodes: [W("얼려 둠"), BA("B와 A 학습"), OUT, SCALE("배율", "랭크↑ 값↓")],
        edges: [{ from: "ba", to: "scale" }, { from: "scale", to: "out" }, { from: "w", to: "out" }],
        marks: [
          { x: 144, y: 176, text: "랭크 8 → 배율 2", tone: "base", anchor: "middle" },
          { x: 144, y: 204, text: "랭크 64 → 배율 0.25", tone: "warn", anchor: "middle" },
        ],
        highlight: ["scale"],
      },
      takeaway: "랭크를 8에서 64로 올리면 배율이 **2에서 0.25**로 줄어듭니다",
      narration: "알파를 16으로 둔 채 랭크를 8에서 64로 올리면 배율이 2에서 0.25로 줄어듭니다.",
      mentions: ["랭크", "배율", "0.25"],
    },
    {
      label: "√r 배율",
      title: "나누는 값을 랭크의 제곱근으로 바꾸면 덜 줄어듭니다",
      subtitle: "rsLoRA가 제안한 배율입니다",
      diagram: {
        nodes: [W("얼려 둠"), BA("B와 A 학습"), OUT, SCALE("√r 배율", "덜 줄어듦", "accent")],
        edges: [{ from: "ba", to: "scale" }, { from: "scale", to: "out" }, { from: "w", to: "out" }],
        marks: [{ x: 144, y: 190, text: "랭크 64에서도 배율 2", tone: "accent", anchor: "middle" }],
        highlight: ["scale"],
      },
      takeaway: "**√r 배율**이면 랭크 64에서도 배율이 **2**로 남습니다",
      narration: "나누는 값을 랭크의 제곱근으로 바꾸면 √r 배율은 랭크 64에서도 2로 남습니다.",
      mentions: ["√r 배율"],
    },
    {
      label: "크기·방향",
      title: "가중치를 열마다 크기와 방향으로 나눠 볼 수 있습니다",
      subtitle: "DoRA가 먼저 하는 일입니다",
      diagram: {
        nodes: [W("열마다 쪼갬"), MAG, DIR],
        edges: [{ from: "w", to: "mag", label: "길이" }, { from: "w", to: "dir" }],
        marks: [{ x: 144, y: 190, text: "열마다 길이와 각도로", tone: "muted", anchor: "middle" }],
        highlight: ["mag", "dir"],
      },
      takeaway: "열마다 **크기**와 **방향**을 따로 떼어 냅니다",
      narration: "가중치의 열을 길이가 1인 방향 벡터와 크기 한 값으로 나눕니다.",
      mentions: ["크기", "방향"],
    },
    {
      label: "방향만",
      title: "어댑터는 방향에만 붙고 크기는 따로 학습합니다",
      subtitle: "LoRA는 둘을 한꺼번에 움직입니다",
      diagram: {
        nodes: [W("열마다 쪼갬"), BA("방향에만"), MAG, DIR],
        edges: [{ from: "w", to: "mag", label: "길이" }, { from: "w", to: "dir" }, { from: "ba", to: "dir", label: "B·A" }],
        pulses: [{ from: "ba", to: "dir", kind: "payload" }],
        marks: [{ x: 70, y: 176, text: "크기는 따로 학습", tone: "store", anchor: "middle" }],
        highlight: ["ba"],
      },
      takeaway: "**어댑터**는 방향에만 붙고 **크기는 따로 학습**합니다",
      narration: "어댑터는 방향에만 붙고 크기는 따로 학습하니, 두 값을 따로 움직일 수 있습니다.",
      mentions: ["어댑터", "크기는 따로 학습"],
    },
  ],
};
