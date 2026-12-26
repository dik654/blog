import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: video-masks(토큰 1,568, 복사 지름길, 보이는 157개) → compare(세 학습 신호) → no-action(행동 없음).
 * 숫자(224×224, 16프레임, 시간 8칸 × 공간 196칸 = 1,568토큰)는 ../../jepa-predict-representations.tsx 머리 주석의 설명용 가정이다.
 */
export const JEPA_CLIP_SHORT: ShortExplainerSpec = {
  id: "jepa-clip",
  tag: "JEPA · 영상과 비교",
  question: "영상은 어디를 가려야 하고, 다른 학습 신호와 무엇이 다를까?",
  scenes: [
    {
      label: "토큰",
      title: "영상은 시간 8칸 곱하기 공간 196칸으로 쪼갠다",
      subtitle: "가정: 224 화면, 16프레임",
      diagram: {
        nodes: [
          { id: "clip", label: "영상 조각", role: "시간 8 x 공간 196", x: C[0], y: R[0], w: 284, tone: "base" },
          { id: "tok", label: "토큰 1,568개", role: "가정 숫자", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "clip", to: "tok" }],
        pulses: [{ from: "clip", to: "tok", kind: "payload" }],
        marks: [{ x: 144, y: 200, text: "가리는 일도 토큰 단위로 한다", anchor: "middle" }],
        highlight: ["tok"],
      },
      takeaway: "영상 한 조각이 토큰 **1,568개**가 된다",
      narration: "프레임 두 장씩 묶은 토막이 시간 8칸을 이루고, 한 장면은 14 x 14의 공간 196칸이다. 영상 조각 하나를 곱하면 토큰 1,568개이고, 가리는 일은 이 토큰 단위로 한다.",
      mentions: ["영상 조각", "토큰 1,568개"],
    },
    {
      label: "지름길",
      title: "한 시점만 가리면 옆 시점을 베껴 맞힌다",
      subtitle: "시간 전체를 가려야 하는 이유",
      diagram: {
        nodes: [
          { id: "clip", label: "영상 조각", role: "시간 8 x 공간 196", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "one", label: "한 시점만", role: "옆 시점을 베낀다", x: C[0], y: R[1], tone: "warn" },
          { id: "full", label: "시간 전체", role: "베낄 곳이 없다", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "clip", to: "one" }, { from: "clip", to: "full" }],
        pulses: [{ from: "clip", to: "full", kind: "payload" }],
        marks: [{ x: 144, y: 200, text: "같은 자리의 나머지 7칸이 보임 대 0칸", anchor: "middle" }],
        highlight: ["one", "full"],
      },
      takeaway: "시간 **전체**를 가리면 복사할 곳이 없다",
      narration: "시간 8칸 중 한 시점만 가리면 같은 자리의 나머지 일곱 칸이 보여서 베끼기만 해도 된다. 시간 전체에 걸쳐 가리면 베낄 칸이 하나도 남지 않는다.",
      mentions: ["한 시점만", "시간 전체"],
    },
    {
      label: "비율",
      title: "가리는 비율이 평균 90%라 보이는 토큰은 약 157개다",
      subtitle: "1,568의 10%",
      diagram: {
        nodes: [
          { id: "vis", label: "보이는 토큰", role: "약 157개", x: C[0], y: R[0], tone: "accent" },
          { id: "hid", label: "가린 토큰", role: "약 1,411개", x: C[1], y: R[0], tone: "store" },
        ],
        edges: [{ from: "vis", to: "hid" }],
        pulses: [{ from: "vis", to: "hid", kind: "payload" }],
        marks: [{ x: 144, y: 128, text: "1,568의 10%가 157", anchor: "middle" }],
        highlight: ["vis", "hid"],
      },
      takeaway: "남은 **157개**로 가린 1,411개의 표현을 맞힌다",
      narration: "저자가 적은 평균 가림 비율 약 90%를 가정 숫자에 대 보면, 보이는 토큰은 약 157개이고 가린 토큰은 약 1,411개다. 보이는 쪽으로 가린 쪽의 표현을 채운다.",
      mentions: ["보이는 토큰", "가린 토큰"],
    },
    {
      label: "복원과 대조",
      title: "복원은 화면을, 대조는 짝을 정답으로 삼는다",
      subtitle: "앞선 두 학습 신호",
      diagram: {
        nodes: [
          { id: "pixel", label: "픽셀 복원", role: "정답은 원래 화면", x: C[0], y: R[0], tone: "base" },
          { id: "contr", label: "증강 대조", role: "정답은 짝 화면", x: C[1], y: R[0], tone: "base" },
        ],
        edges: [{ from: "pixel", to: "contr", dir: "none", dashed: true }],
        marks: [
          { x: 144, y: 128, text: "복원: 디코더가 필요", anchor: "middle" },
          { x: 144, y: 156, text: "대조: 다른 샘플이 필요", anchor: "middle" },
        ],
        highlight: ["pixel", "contr"],
      },
      takeaway: "둘 다 정답이 **사람이 정한** 쪽에 있다",
      narration: "픽셀 복원은 가린 화면을 그대로 되살리는 디코더가 있어야 한다. 증강 대조는 같은 장면의 증강 짝을 끌어당기고 다른 샘플을 밀어내므로 증강과 비교 대상을 사람이 설계한다.",
      mentions: ["픽셀 복원", "증강 대조"],
    },
    {
      label: "표현 맞히기",
      title: "표현 맞히기는 정답을 교사가 만든 표현에 둔다",
      subtitle: "디코더도 증강 짝도 없다",
      diagram: {
        nodes: [
          { id: "pixel", label: "픽셀 복원", role: "정답은 원래 화면", x: C[0], y: R[0], tone: "muted" },
          { id: "contr", label: "증강 대조", role: "정답은 짝 화면", x: C[1], y: R[0], tone: "muted" },
          { id: "repm", label: "표현 맞히기", role: "정답은 교사 표현", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "pixel", to: "repm", dir: "none" }, { from: "contr", to: "repm", dir: "none" }],
        marks: [{ x: 144, y: 200, text: "대신 붕괴를 따로 막아야 한다", anchor: "middle" }],
        highlight: ["repm"],
      },
      takeaway: "정답의 자리가 **표현**으로 옮겨 갔다",
      narration: "표현 맞히기는 정답을 교사가 만든 표현에 둔다. 픽셀 복원과 달리 화면을 그려 내는 디코더가 필요 없고, 증강 대조와 달리 증강으로 만든 짝도 필요 없다. 그 대신 모든 표현이 같아지는 붕괴를 따로 막아야 한다.",
      mentions: ["표현 맞히기", "픽셀 복원", "증강 대조"],
    },
    {
      label: "행동 없음",
      title: "이 과정의 입력에는 행동이 없다",
      subtitle: "영상만 보고 표현만 맞힌다",
      diagram: {
        nodes: [
          { id: "only", label: "영상만", role: "사전학습의 입력", x: C[0], y: R[0], tone: "accent" },
          { id: "act", label: "행동 입력", role: "이 과정엔 없다", x: C[1], y: R[0], tone: "warn" },
          { id: "repm", label: "표현 맞히기", role: "정답은 교사 표현", x: C[0], y: R[1], w: 284, tone: "base" },
        ],
        edges: [{ from: "only", to: "repm" }, { from: "act", to: "repm", dashed: true }],
        pulses: [{ from: "only", to: "repm", kind: "payload" }],
        highlight: ["only", "act"],
      },
      takeaway: "행동을 받는 부분은 **나중에** 붙인다",
      narration: "사전학습은 영상만 입력으로 받아 표현 맞히기를 하고, 행동 입력은 이 과정에 없다. 행동을 받는 부분을 얹는 일은 뒤 글이 다룬다.",
      mentions: ["영상만", "행동 입력", "표현 맞히기"],
    },
  ],
};
