import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(작은 얼굴이 먼저 바뀐다) → token-budget(칸 수) → roi-crop(잘라 보내기) → 예산 넘김.
 * 사례: 전신 프레임에서 얼굴 하나만 다듬는 편집. 숫자는 ../../roi-resolution-identity-budget.tsx 머리 주석의 설명용 가정과 같다.
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

const N = (id: string, label: string, role: string, col: number, row: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const ROI_BUDGET_SHORT: ShortExplainerSpec = {
  id: "roi-resolution-budget",
  tag: "생성 모델 · 해상도 예산",
  question: "전신 사진에서 얼굴만 다듬었는데 왜 다른 사람이 될까?",
  scenes: [
    {
      label: "줄임",
      title: "먼저 프레임을 더 작은 잠재 표현으로 바꾼다",
      subtitle: "모델은 픽셀이 아니라 잠재를 본다",
      diagram: {
        nodes: [N("frame", "전신 프레임", "얼굴이 작음", 0, 0), N("latent", "잠재 표현", "가로세로 1/8", 1, 0, "store"), N("model", "편집 모델", "잠재에서 편집", 1, 1)],
        edges: [{ from: "frame", to: "latent", label: "축소" }, { from: "latent", to: "model", label: "편집" }],
        pulses: [{ from: "frame", to: "latent", kind: "payload" }, { from: "latent", to: "model", kind: "payload", delay: 0.8 }],
        highlight: ["latent"],
      },
      takeaway: "모델이 보는 것은 **잠재 표현**이다",
      narration: "전신 프레임은 오토인코더를 지나며 가로세로가 8분의 1(가정)로 줄어든 잠재 표현이 된다. 편집 모델은 이 작은 표현을 바꾼다.",
      mentions: ["전신 프레임", "잠재 표현", "편집 모델"],
    },
    {
      label: "칸 수",
      title: "얼굴이 차지하는 칸은 몇 개 되지 않는다",
      subtitle: "96픽셀(가정) → 토큰 36개",
      diagram: {
        nodes: [N("frame", "전신 프레임", "얼굴 96픽셀", 0, 0, "muted"), N("latent", "잠재 표현", "가로세로 1/8", 1, 0, "store"), N("face", "얼굴 칸", "한 변 6개", 1, 1, "accent")],
        edges: [{ from: "frame", to: "latent", label: "축소" }, { from: "latent", to: "face", label: "패치" }],
        pulses: [{ from: "latent", to: "face", kind: "payload" }],
        highlight: ["face"],
      },
      takeaway: "작은 얼굴은 **얼굴 칸**이 적다",
      narration: "얼굴이 96픽셀(가정)이면 잠재에서 한 변이 12칸이고, 2칸 패치로 묶으면 한 변의 토큰은 6개, 면적으로 36개다. 얼굴 칸에 담긴 정보는 그만큼뿐이다.",
      mentions: ["얼굴 칸"],
    },
    {
      label: "채움",
      title: "정보가 모자란 자리는 모델이 배운 사전 분포가 채운다",
      subtitle: "노이즈 비율을 낮춰도 남길 원본이 적다",
      diagram: {
        nodes: [N("latent", "잠재 표현", "가로세로 1/8", 1, 0, "muted"), N("face", "얼굴 칸", "한 변 6개", 1, 1, "warn"), N("model", "편집 모델", "사전이 채움", 0, 1, "warn")],
        edges: [{ from: "latent", to: "face", dir: "none" }, { from: "face", to: "model", label: "편집" }],
        pulses: [{ from: "face", to: "model", kind: "payload" }],
        highlight: ["model"],
      },
      takeaway: "모자란 정보는 모델이 **지어서** 채운다",
      narration: "얼굴 칸이 토큰 36개라는 값은 계산 예시다. 원래 정보가 부족하면 노이즈 비율을 낮춰도 모습이 달라질 수 있다. 편집 모델마다 어느 크기부터 얼굴을 보존하는지 직접 잰다.",
      mentions: ["얼굴 칸", "편집 모델"],
    },
    {
      label: "자르기",
      title: "얼굴 영역만 잘라 모델에 보낸다",
      subtitle: "답은 대상을 크게 만드는 쪽에 있다",
      diagram: {
        nodes: [N("frame", "전신 프레임", "얼굴 96픽셀", 0, 0, "muted"), N("crop", "잘라낸 영역", "얼굴 320픽셀", 1, 0, "accent"), N("model", "편집 모델", "토큰 400개", 1, 1)],
        edges: [{ from: "frame", to: "crop", label: "자름" }, { from: "crop", to: "model", label: "요청" }],
        pulses: [{ from: "frame", to: "crop", kind: "payload" }, { from: "crop", to: "model", kind: "request", delay: 0.8 }],
        highlight: ["crop"],
      },
      takeaway: "**잘라낸 영역**이 대상을 키운다",
      narration: "얼굴 주변만 잘라 320픽셀(가정)로 키워 보내면 한 변의 토큰이 20개, 면적으로 400개가 된다. 편집 모델이 36개일 때보다 열 배 넘는 칸을 받는다.",
      mentions: ["잘라낸 영역", "편집 모델"],
    },
    {
      label: "합성",
      title: "고친 영역을 원래 자리에 합성한다",
      subtitle: "프레임의 나머지는 건드리지 않는다",
      diagram: {
        nodes: [N("frame", "전신 프레임", "나머지는 그대로", 0, 0, "muted"), N("out", "합성 결과", "원위치에 붙임", 0, 1, "accent"), N("model", "편집 모델", "고친 영역", 1, 1)],
        edges: [{ from: "model", to: "out", label: "결과" }, { from: "frame", to: "out", dir: "none" }],
        pulses: [{ from: "model", to: "out", kind: "payload" }],
        highlight: ["out"],
      },
      takeaway: "결과를 **원위치**에 붙인다",
      narration: "편집 모델이 돌려준 고친 영역을 잘라낸 자리에 다시 붙여 합성 결과를 만든다. 프레임의 나머지 픽셀은 처음부터 모델에 보내지 않았으니 그대로다.",
      mentions: ["합성 결과", "편집 모델", "원위치"],
    },
    {
      label: "예산",
      title: "크롭이 모델의 예산보다 크면 모델이 다시 줄인다",
      subtitle: "크게 자를수록 좋은 것은 아니다",
      diagram: {
        nodes: [N("crop", "잘라낸 영역", "400만 픽셀", 0, 0, "warn"), N("model", "편집 모델", "예산 100만", 1, 0, "warn"), N("face", "얼굴", "절반으로 줄음", 1, 1, "warn")],
        edges: [{ from: "crop", to: "model", label: "전송" }, { from: "model", to: "face", label: "축소" }],
        pulses: [{ from: "crop", to: "model", kind: "payload" }, { from: "model", to: "face", kind: "request", delay: 0.8 }],
        highlight: ["face"],
      },
      takeaway: "예산을 넘기면 **얼굴이 다시** 작아진다",
      narration: "예산이 100만 픽셀(가정)인 편집 모델에 400만 픽셀짜리 잘라낸 영역을 보내면 한 변이 절반으로 줄어서 들어간다. 키우려던 얼굴이 도로 작아진다.",
      mentions: ["잘라낸 영역", "편집 모델", "얼굴"],
    },
  ],
};
