import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #temperature. 분포 [0.50, 0.20, 0.15, 0.10, 0.05]에 T=0.5와 T=2를 적용한 값은 본문 둘째 문단과 같다.
 * 격자: 왼쪽 열 [분포 | 온도 T | T=2], 오른쪽 열 [ | T=0.5 | 자르기 입력].
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const DIST = N("dist", "분포", "A 0.50 … E 0.05", C[0], R[0]);
const TEMP = (tone: ShortNode["tone"] = "base") => N("temp", "온도 T", "logit ÷ T", C[0], R[1], tone);
const SHARP = N("sharp", "T=0.5", "A가 0.769", C[1], R[1], "accent");
const FLAT = N("flat", "T=2", "A가 0.340", C[0], R[2], "accent");
const CUT = N("cut", "자르기 입력", "top-k·top-p로", C[1], R[2], "store");

export const TEMPERATURE_SHORT: ShortExplainerSpec = {
  id: "sampling-temperature",
  tag: "Temperature",
  question: "온도를 바꾸면 같은 분포의 모양이 어떻게 달라질까?",
  scenes: [
    {
      label: "나누기",
      title: "logit을 T로 나눈 뒤 softmax에 넣는다",
      subtitle: "분포의 모양만 바뀌고 토큰 순서는 그대로다",
      diagram: {
        nodes: [DIST, TEMP("accent")],
        edges: [{ from: "dist", to: "temp" }],
        pulses: [{ from: "dist", to: "temp", kind: "payload" }],
        highlight: ["temp"],
      },
      takeaway: "**온도 T**는 logit 간격을 좁히거나 넓힌다",
      narration: "온도 T가 1보다 작으면 상위 토큰에 확률이 더 몰리고 1보다 크면 토큰 사이 확률 차이가 줄어 분포가 평평해진다. 이 변환은 softmax 글이 정의했고, 이 글은 그 결과가 자르기의 입력이 되는 것만 본다.",
      mentions: ["분포", "온도 T"],
    },
    {
      label: "뾰족",
      title: "T=0.5이면 1등 토큰 A가 0.50에서 0.769로 커진다",
      subtitle: "나머지는 0.123·0.069·0.031·0.008로 줄어든다",
      diagram: {
        nodes: [DIST, TEMP(), SHARP],
        edges: [{ from: "dist", to: "temp" }, { from: "temp", to: "sharp" }],
        pulses: [{ from: "temp", to: "sharp", kind: "payload" }],
        highlight: ["sharp"],
      },
      takeaway: "**T=0.5**는 1등 토큰에 확률을 몰아 준다",
      narration: "5개 토큰 분포에 온도 T=0.5를 적용하면 [0.769, 0.123, 0.069, 0.031, 0.008]가 된다. 원래 확률 p를 p의 1/T제곱으로 올려 다시 정규화한 것과 같은 결과다.",
      mentions: ["T=0.5", "온도 T"],
    },
    {
      label: "평평",
      title: "T=2이면 다섯 토큰의 확률이 서로 가까워진다",
      subtitle: "A는 0.340, E는 0.107이 된다",
      diagram: {
        nodes: [DIST, TEMP(), SHARP, FLAT],
        edges: [{ from: "dist", to: "temp" }, { from: "temp", to: "sharp" }, { from: "temp", to: "flat" }],
        pulses: [{ from: "temp", to: "flat", kind: "payload" }],
        highlight: ["flat"],
      },
      takeaway: "**T=2**는 후보 사이의 차이를 줄인다",
      narration: "같은 분포에 온도 T=2를 적용하면 [0.340, 0.215, 0.186, 0.152, 0.107]로 다섯 확률이 서로 가까워진다. 1등 A가 여전히 가장 크지만 나머지가 뽑힐 몫이 커진다.",
      mentions: ["T=2", "온도 T"],
    },
    {
      label: "입력",
      title: "조절된 분포가 top-k와 top-p의 입력이 된다",
      subtitle: "자르기는 이 분포 위에서 몇 개를 남길지 정한다",
      diagram: {
        nodes: [DIST, TEMP("muted"), SHARP, FLAT, CUT],
        edges: [{ from: "sharp", to: "cut" }, { from: "flat", to: "cut" }],
        pulses: [{ from: "flat", to: "cut", kind: "payload" }],
        highlight: ["cut"],
      },
      takeaway: "**자르기 입력**은 온도가 먼저 만든 분포다",
      narration: "뒤에 나오는 top-k와 top-p는 T=0.5로 뾰족해지거나 T=2로 평평해진 분포 위에서 남길 토큰을 정한다. 같은 p라도 분포 모양이 다르면 남는 개수가 달라지는 이유가 여기에 있다.",
      mentions: ["자르기 입력", "T=0.5", "T=2"],
      textOnly: ["top-k", "top-p"], // 두 규칙은 이 절에서 상자로 그리지 않고 다음 절 머리 그림에서 그린다.
    },
  ],
};
