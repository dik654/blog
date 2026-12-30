import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/xgboost-tree-objective의 절 머리 흐름 그림. 숫자는 해당 절 본문과 그림의 값(가정 포함)이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 1절 split-gain */
export const XG_GAIN: ShortExplainerSpec = {
  id: "xg-gain",
  tag: "1절 분할 이득",
  question: "나누면 이득인가?",
  scenes: [
    {
      label: "부모",
      title: "나누기 전 잎의 점수를 먼저 적는다",
      subtitle: "G²/(H+λ)",
      diagram: { nodes: [N("parent", "부모 잎", "G·H 합", C[0], R[0], "accent"), N("score", "부모 점수", "한 잎일 때", C[1], R[1])], edges: [{ from: "parent", to: "score" }] },
      takeaway: "**부모 점수**가 견줄 기준이다",
      narration: "부모 잎은 안에 든 행의 G와 H를 모두 더한다. 부모 점수는 이 잎을 그대로 둘 때의 값이다.",
      mentions: ["부모 잎", "부모 점수"],
    },
    {
      label: "자식",
      title: "경계 하나가 행을 두 집합으로 가른다",
      subtitle: "두 자식의 G·H 합",
      diagram: { nodes: [N("parent", "부모 잎", "G·H 합", C[0], R[0]), N("score", "부모 점수", "한 잎일 때", C[1], R[1]), N("kids", "두 자식", "왼쪽·오른쪽", C[0], R[2], "accent")], edges: [{ from: "parent", to: "score" }, { from: "parent", to: "kids" }], pulses: [{ from: "parent", to: "kids", kind: "payload" }], highlight: ["kids"] },
      takeaway: "**두 자식**의 점수를 더해 새 상태를 잰다",
      narration: "두 자식에서 각각 G와 H를 모아 잎의 점수를 구한다. 왼쪽과 오른쪽의 G를 더하면 부모의 G가 되고, H도 마찬가지다.",
      mentions: ["두 자식"],
    },
    {
      label: "비용",
      title: "개선분에서 분할 비용 γ를 뺀다",
      subtitle: "Gain≤0이면 버린다",
      diagram: { nodes: [N("parent", "부모 잎", "G·H 합", C[0], R[0]), N("score", "부모 점수", "한 잎일 때", C[1], R[1]), N("kids", "두 자식", "왼쪽·오른쪽", C[0], R[2]), N("cost", "분할 비용", "γ", C[1], R[3]), N("gain", "이득", "양수만 후보", C[1], R[2], "accent")], edges: [{ from: "kids", to: "gain" }, { from: "score", to: "gain" }, { from: "cost", to: "gain" }], pulses: [{ from: "kids", to: "gain", kind: "payload" }], highlight: ["gain"] },
      takeaway: "**이득**이 0보다 클 때만 잎을 둘로 만든다",
      narration: "두 자식의 점수 합에서 부모 점수를 뺀다. 차이의 절반에서 분할 비용을 뺀 이득이 0 이하면 후보를 버린다. 학습 자료로 근사한 값이므로 검증 성능도 좋아진다는 보장은 없다.",
      mentions: ["분할 비용", "이득"],
    },
  ],
};

/* 3절 evidence */
export const XG_OPTIONS: ShortExplainerSpec = {
  id: "xg-options",
  tag: "3절 설정과 근거",
  question: "숫자는 무엇을 바꾸나?",
  scenes: [
    {
      label: "깊이",
      title: "max_depth는 모델이 낼 수 있는 모양이다",
      subtitle: "capacity",
      diagram: { nodes: [N("depth", "max_depth", "함수의 크기", C[0], R[0], "accent"), N("model", "모델", "capacity", C[1], R[1])], edges: [{ from: "depth", to: "model" }] },
      takeaway: "**max_depth**는 **모델**의 capacity를 정한다",
      narration: "max_depth는 나무 하나가 가질 수 있는 분할의 깊이를 정한다. 이 값은 모델의 capacity를 바꾼다.",
      mentions: ["max_depth", "모델"],
    },
    {
      label: "구간",
      title: "max_bin은 후보 경계의 해상도다",
      subtitle: "search approximation",
      diagram: { nodes: [N("depth", "max_depth", "함수의 크기", C[0], R[0]), N("model", "모델", "capacity", C[1], R[1]), N("bin", "max_bin", "후보 해상도", C[0], R[2], "accent")], edges: [{ from: "depth", to: "model" }, { from: "bin", to: "model" }], highlight: ["bin"] },
      takeaway: "**max_bin**은 분할 후보를 얼마나 촘촘히 볼지다",
      narration: "max_bin은 연속값을 몇 개의 통으로 근사할지 정한다. 작으면 빠르지만 경계를 거칠게 본다.",
      mentions: ["max_bin"],
    },
    {
      label: "장치",
      title: "device는 계산이 도는 길이다",
      subtitle: "실행 경로",
      diagram: { nodes: [N("depth", "max_depth", "함수의 크기", C[0], R[0]), N("model", "모델", "capacity", C[1], R[1]), N("bin", "max_bin", "후보 해상도", C[0], R[2]), N("dev", "device", "CPU·GPU", C[1], R[2], "accent")], edges: [{ from: "depth", to: "model" }, { from: "bin", to: "model" }], highlight: ["dev"] },
      takeaway: "**device**는 실행 경로라 결과를 다시 잰다",
      narration: "device는 같은 학습을 어느 장치에서 돌릴지 정한다. 버전과 장치에 따라 builder와 결정성이 다를 수 있어 속도는 따로 잰다.",
      mentions: ["device"],
    },
    {
      label: "근거",
      title: "논문의 결과는 그 조건 안에서만 읽는다",
      subtitle: "KDD 2016",
      diagram: { nodes: [N("depth", "max_depth", "함수의 크기", C[0], R[0], "muted"), N("model", "모델", "capacity", C[1], R[1], "muted"), N("bin", "max_bin", "후보 해상도", C[0], R[2], "muted"), N("dev", "device", "CPU·GPU", C[1], R[2], "muted"), N("paper", "논문 근거", "당시 조건", C[1], R[0], "store")], highlight: ["paper"] },
      takeaway: "**논문 근거**는 지금의 모든 장치로 넓히지 않는다",
      narration: "논문 근거는 당시 builder·hardware·dataset·baseline의 것이다. 지금의 모든 version과 device에서 가장 빠르거나 정확하다는 뜻은 아니다.",
      mentions: ["논문 근거"],
    },
  ],
};
