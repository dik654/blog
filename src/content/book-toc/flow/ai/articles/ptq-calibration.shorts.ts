// 장면 1 overview, 장면 2 quantization-axes, 장면 3 scale-granularity, 장면 4 dynamic-static-outliers, 장면 5 coverage, 장면 6 release
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/ptq-calibration. 장 그림(model compression)의 "눈금 보정" 칸을 확대한 그림이다.
 * 구체물은 가중치 4,096개를 128개씩 묶어 scale 32개를 얻는 일이다. 값은 글의 것이고 outlier 16은 그림용 가정이다.
 */
const ZOOM = { path: ["줄이고 짜기", "모델 경량화", "눈금 보정"], origin: { x: 222, y: 22 } } as const;
const W = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "w", label: "가중치", role, x: C[0], y: R[0], tone });
const P = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "p", label: "표본", role, x: C[1], y: R[0], tone });
const AX = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "ax", label: "PTQ", role, x: C[1], y: R[1], tone });
const G = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "g", label: "scale", role, x: C[0], y: R[1], tone });
const OUT: ShortNode = { id: "out", label: "outlier", role: "16 (가정)", x: C[0], y: R[2], tone: "warn" };
const WORST: ShortNode = { id: "worst", label: "최악 칸", role: "4% 포화", x: C[1], y: R[2], tone: "warn" };
const ART: ShortNode = { id: "art", label: "artifact", role: "scale·packing", x: C[1], y: R[3], tone: "accent" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-ptq",
  tag: "28장 눈금 보정",
  question: "scale은 몇 개, 어디서?",
  scenes: [
    {
      label: "표본",
      title: "학습 없이 표본으로 눈금을 정한다",
      subtitle: "1절 · checkpoint 고정",
      diagram: {
        nodes: [W("4,096개", "accent"), P("대표 입력")],
        edges: [{ from: "p", to: "w", label: "관측" }],
        pulses: [{ from: "p", to: "w", kind: "payload" }],
        marks: [{ x: 144, y: R[1] + 24, text: "weight는 다시 학습하지 않음", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["p"],
      },
      takeaway: "**가중치**는 그대로 두고 range만 관측한다",
      narration: "가중치 4,096개를 다시 학습하지 않고, 대표 입력 표본을 흘려 tensor range를 관측해 배율을 정한다.",
      mentions: ["가중치", "표본"],
    },
    {
      label: "두 축",
      title: "언제 바꾸고 무엇을 바꿀지 정한다",
      subtitle: "2절 · PTQ·QAT, weight·activation",
      diagram: {
        nodes: [W("4,096개"), P("대표 입력", "muted"), AX("학습 뒤에 보정")],
        edges: [{ from: "p", to: "w", label: "관측" }],
        marks: [{ x: 70, y: R[2] + 24, text: "weight", tone: "accent", anchor: "middle" }, { x: 226, y: R[2] + 24, text: "activation", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["ax"],
      },
      takeaway: "**PTQ**는 학습이 끝난 뒤에 오차를 다룬다",
      narration: "PTQ는 학습 뒤에 보정하고 QAT는 학습 중에 적응한다. 낮추는 대상이 weight인지 activation인지도 따로 정한다.",
      mentions: ["PTQ", "weight", "activation"],
    },
    {
      label: "묶음",
      title: "128개씩 묶으면 scale은 32개다",
      subtitle: "3절 · metadata 96B",
      diagram: {
        nodes: [W("128개씩"), AX("학습 뒤", "muted"), G("32개")],
        edges: [{ from: "w", to: "g" }],
        marks: [{ x: 144, y: R[2] + 24, text: "metadata 32×3 = 96B", tone: "accent", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["g"],
      },
      takeaway: "묶음이 작을수록 **scale**과 metadata가 는다",
      narration: "4,096개를 128개씩 나누면 scale이 32개이고, scale 2바이트와 zero-point 1바이트를 함께 적어 raw metadata가 96바이트다.",
      mentions: ["scale", "metadata"],
    },
    {
      label: "outlier",
      title: "큰 채널 하나가 range를 넓힌다",
      subtitle: "4절 · static·dynamic",
      diagram: {
        nodes: [W("128개씩"), P("static용", "base"), G("32개", "muted"), OUT],
        edges: [{ from: "w", to: "g" }, { from: "g", to: "out", label: "range" }],
        marks: [{ x: 226, y: R[2] + 24, text: "실행 때는 dynamic", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["out"],
      },
      takeaway: "**outlier**가 있으면 나머지 값의 눈금이 벌어진다",
      narration: "static은 표본으로 미리, dynamic은 실행 때 range를 정한다. 어느 쪽이든 outlier 하나가 range를 정하면 나머지의 rounding error가 커진다.",
      mentions: ["outlier", "static", "dynamic"],
    },
    {
      label: "최악 칸",
      title: "전체 0.01%여도 한 칸은 4%일 수 있다",
      subtitle: "5절 · layer×slice 최대값",
      diagram: {
        nodes: [W("128개씩"), G("32개", "muted"), OUT, WORST],
        edges: [{ from: "w", to: "g" }, { from: "out", to: "worst", dir: "none", dashed: true }],
        marks: [{ x: 144, y: R[3] + 24, text: "전체 평균 0.01%", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["worst"],
      },
      takeaway: "평균 대신 **최악 칸**을 본다",
      narration: "validation 원소 전체의 포화가 0.01%여도 긴 한국어 slice의 layer 20은 4%일 수 있다. 그래서 layer와 slice별 최악 칸을 남긴다.",
      mentions: ["최악 칸"],
    },
    {
      label: "내보내기",
      title: "검증을 통과한 것만 묶어 낸다",
      subtitle: "6절 · artifact",
      diagram: {
        nodes: [W("4,096개"), G("32개", "base"), WORST, ART],
        edges: [{ from: "w", to: "g" }, { from: "worst", to: "art", label: "통과 뒤" }],
        marks: [{ x: 70, y: R[3] + 24, text: "fallback도 기록", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["art"],
      },
      takeaway: "**artifact**는 scale과 packing까지 함께 고정한다",
      narration: "scale 32개만 저장해서는 부족하다. 최악 칸을 확인한 뒤 packing, dtype, fallback과 검증 결과를 artifact 하나로 묶는다.",
      mentions: ["artifact", "scale", "최악 칸"],
    },
  ],
};
