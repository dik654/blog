import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1절)와 card(7절). 이용 조건이 붙는 곳 셋(모델, 자료, 출력)과 그것이 데이터 카드 한 장에 모이는 흐름이다.
 * 조항과 꼬리표는 2026-12-25에 원문과 저장소 정보를 직접 열어 확인한 것이고 본문의 같은 절에서 인용한다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

const MODEL = (tone: ShortNode["tone"] = "accent") => N("model", "모델", "라이선스 원문", C[0], R[0], tone);
const DATA = (tone: ShortNode["tone"] = "accent") => N("data", "자료", "꼬리표와 약관", C[1], R[0], tone);
const OUT = (tone: ShortNode["tone"] = "accent") => N("out", "출력", "큰 모델의 답", C[0], R[1], tone);
const PII = (tone: ShortNode["tone"] = "accent") => N("pii", "개인정보", "근거와 조치", C[1], R[1], tone);
const DOOR = (tone: ShortNode["tone"] = "warn") => N("door", "다른 모델 학습", "문이 열려 있나", C[0], R[2], tone);
const CARD = N("card", "데이터 카드", "한 장에 적기", C[0], R[3], "store");

export const LICENSING_THREE_SHORT: ShortExplainerSpec = {
  id: "model-data-output-terms",
  tag: "이용 조건 · 세 곳",
  question: "공개 모델로 학습할 때 이용 조건은 어디에 붙어 있을까?",
  scenes: [
    {
      label: "모델",
      title: "모델에는 라이선스 원문이 붙어 있습니다",
      subtitle: "앞 글에서 읽는 법을 보았습니다",
      diagram: {
        nodes: [MODEL()],
        marks: [{ x: 144, y: 100, text: "파생 모델·출력·이름 의무", anchor: "middle", tone: "accent" }],
        highlight: ["model"],
      },
      takeaway: "모델의 조건은 **LICENSE 파일**에 있습니다",
      narration: "모델 저장소의 라이선스 원문에는 파생 모델의 정의와 출력에 대한 조항이 함께 적혀 있습니다. 그중 출력으로 다른 모델을 학습하는 쪽을 따라가 봅니다.",
      mentions: ["모델", "라이선스 원문"],
    },
    {
      label: "자료",
      title: "자료에는 출처마다 다른 꼬리표가 붙습니다",
      subtitle: "모델과 다른 조건입니다",
      diagram: {
        nodes: [MODEL("base"), DATA()],
        edges: [{ from: "model", to: "data", dir: "none" }],
        pulses: [{ from: "model", to: "data", kind: "request" }],
        marks: [{ x: 144, y: 112, text: "BY · SA · ND · NC", anchor: "middle", tone: "accent" }, { x: 144, y: 138, text: "모델과 따로 확인", anchor: "middle", tone: "base" }],
        highlight: ["data"],
      },
      takeaway: "자료의 꼬리표는 **출처마다** 다릅니다",
      narration: "자료에는 CC BY-SA, CC BY-ND, CC BY-NC처럼 출처마다 다른 꼬리표와 약관이 붙어 있고, 모델 라이선스와는 따로 확인해야 합니다.",
      mentions: ["자료", "꼬리표와 약관"],
    },
    {
      label: "출력",
      title: "큰 모델의 출력에도 조건이 따라옵니다",
      subtitle: "서비스 약관과 모델 라이선스가 갈립니다",
      diagram: {
        nodes: [MODEL("base"), DATA("base"), OUT()],
        edges: [{ from: "model", to: "out", label: "답을 만든다" }],
        pulses: [{ from: "model", to: "out", kind: "payload" }],
        highlight: ["out"],
      },
      takeaway: "출력은 **약관**이나 라이선스를 따라옵니다",
      narration: "큰 모델의 답을 합성 자료로 쓰면 그 답에도 서비스 약관이나 모델 라이선스의 조건이 따라옵니다. 공개 모델이면 라이선스 파일이, 서비스형이면 이용 약관이 기준입니다.",
      mentions: ["출력", "큰 모델의 답"],
    },
    {
      label: "문",
      title: "출력으로 다른 모델을 학습하는 길에 문이 있습니다",
      subtitle: "열린 곳, 이름을 붙이라는 곳, 막은 곳이 있습니다",
      diagram: {
        nodes: [MODEL("base"), DATA("base"), OUT("base"), DOOR()],
        edges: [{ from: "out", to: "door", label: "학습?" }],
        pulses: [{ from: "out", to: "door", kind: "request" }],
        marks: [{ x: 144, y: 216, text: "금지 · 이름 의무 · 파생으로 봄", anchor: "middle", tone: "warn" }],
        highlight: ["door"],
      },
      takeaway: "**다른 모델 학습**의 문이 열리는 조건을 찾습니다",
      narration: "출력으로 다른 모델 학습을 하는 길은 원문마다 다르게 다뤄집니다. 경쟁 모델 개발을 금지하는 곳, 배포하면 이름 접두를 요구하는 곳, 만든 모델을 파생으로 취급하는 곳이 있어 문이 열려 있나를 원문에서 찾습니다.",
      mentions: ["다른 모델 학습", "문이 열려 있나"],
    },
    {
      label: "개인정보",
      title: "자료에 사람의 정보가 있으면 근거와 조치를 적습니다",
      subtitle: "공개된 글이라도 같습니다",
      diagram: {
        nodes: [MODEL("base"), DATA("base"), OUT("base"), PII(), DOOR("base")],
        edges: [{ from: "data", to: "pii" }],
        pulses: [{ from: "data", to: "pii", kind: "request" }],
        highlight: ["pii"],
      },
      takeaway: "처리 **근거와 조치**를 함께 남깁니다",
      narration: "자료에 개인정보가 들어 있을 수 있으면 처리의 근거와 취한 안전조치를 적어 둡니다. 개인정보보호위원회의 2024년 안내서 브리핑이 정당한 이익의 요건과 조치의 예를 설명합니다.",
      mentions: ["개인정보", "근거와 조치"],
    },
    {
      label: "카드",
      title: "세 곳의 조건은 데이터 카드 한 장에 모읍니다",
      subtitle: "읽은 날짜와 원문 위치까지 적습니다",
      diagram: {
        nodes: [MODEL("base"), DATA("base"), OUT("base"), PII("base"), DOOR("base"), CARD],
        edges: [{ from: "door", to: "card" }],
        pulses: [{ from: "door", to: "card", kind: "payload" }],
        highlight: ["card"],
      },
      takeaway: "조건은 한 장에 **날짜와 함께** 적어 둡니다",
      narration: "읽은 조항과 판, 읽은 날짜를 데이터 카드에 모아 한 장에 적기로 하면 나중에 삭제 요청이나 약관 개정이 왔을 때 어떤 자료가 걸리는지 바로 찾습니다.",
      mentions: ["데이터 카드", "한 장에 적기"],
    },
  ],
};
