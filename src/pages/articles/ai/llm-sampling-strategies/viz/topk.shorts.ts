import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #top-k. T=1인 원본 분포 [0.50, 0.20, 0.15, 0.10, 0.05]에 k=2를 적용하면 합 0.7로 나눠 A=0.714, B=0.286이다.
 * 격자: 왼쪽 열 [분포 | 버린 것 | 결과], 오른쪽 열 [자르기 | 남긴 것 | 재정규화].
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const DIST = N("dist", "분포", "T=1, A~E 확률", C[0], R[0]);
const CUT = N("cut", "top-k", "k=2 고정", C[1], R[0], "accent");
const KEEP = N("keep", "남긴 것", "A 0.50 · B 0.20", C[1], R[1], "accent");
const DROP = N("drop", "버린 것", "C·D·E는 0", C[0], R[1], "warn");
const NORM = N("norm", "재정규화", "합 0.7로 나눔", C[1], R[2]);
const OUT = N("out", "결과", "A 0.714 · B 0.286", C[0], R[2], "store");

export const TOPK_SHORT: ShortExplainerSpec = {
  id: "sampling-topk",
  tag: "Top-k",
  question: "top-k는 분포를 어떻게 자르고 다시 맞출까?",
  scenes: [
    {
      label: "k 고정",
      title: "분포를 큰 순서로 세워 k개까지만 남기기로 한다",
      subtitle: "k는 분포 모양과 상관없는 고정 값이다",
      diagram: {
        nodes: [DIST, CUT],
        edges: [{ from: "dist", to: "cut" }],
        marks: [
          { x: 144, y: 112, text: "A 0.50 · B 0.20 · C 0.15", anchor: "middle" },
          { x: 144, y: 134, text: "D 0.10 · E 0.05", anchor: "middle" },
        ],
        pulses: [{ from: "dist", to: "cut", kind: "payload" }],
        highlight: ["cut"],
      },
      takeaway: "**top-k**는 k개를 정해 두고 시작한다",
      narration: "앞 절에서 온도로 바꾼 분포가 아니라 T=1인 원본 분포를 가져온다. top-k는 확률이 큰 순서로 k개 토큰만 남기는 규칙이다. k는 고정 값이라 아주 평평한 분포에서도 정확히 k개만 남는다.",
      mentions: ["분포", "top-k"],
    },
    {
      label: "자르기",
      title: "k=2이면 A·B만 남고 C·D·E는 확률 0이 된다",
      subtitle: "C의 0.15는 B의 0.20과 크게 다르지 않아도 버려진다",
      diagram: {
        nodes: [DIST, CUT, KEEP, DROP],
        edges: [{ from: "cut", to: "keep" }, { from: "dist", to: "drop", label: "버림", dashed: true }],
        pulses: [{ from: "cut", to: "keep", kind: "payload" }],
        highlight: ["keep", "drop"],
      },
      takeaway: "**버린 것**은 아슬아슬하게 밀려난 C까지 0이 된다",
      narration: "앞 장면의 분포에 k=2를 적용하면 A와 B는 확률 그대로 남긴 것 칸에 들어가고, C·D·E는 버린 것 칸에서 0이 된다. 동률인 토큰 사이의 순서는 구현의 정렬 규칙에 따라 다를 수 있다.",
      mentions: ["남긴 것", "버린 것"],
    },
    {
      label: "다시 맞춤",
      title: "남은 합 0.7로 나누면 A는 0.714, B는 0.286이 된다",
      subtitle: "재정규화 뒤에야 표본을 뽑을 수 있다",
      diagram: {
        nodes: [DIST, CUT, KEEP, DROP, NORM, OUT],
        edges: [{ from: "keep", to: "norm" }, { from: "norm", to: "out" }],
        pulses: [{ from: "norm", to: "out", kind: "payload" }],
        highlight: ["norm", "out"],
      },
      takeaway: "**재정규화**로 남은 둘의 합이 다시 1이 된다",
      narration: "남은 A와 B의 합은 0.50에 0.20을 더한 0.7이다. 각각을 0.7로 나누면 0.714와 0.286이 되고, 이 결과 분포에서 토큰 하나를 뽑는다.",
      mentions: ["재정규화", "결과"],
    },
  ],
};
