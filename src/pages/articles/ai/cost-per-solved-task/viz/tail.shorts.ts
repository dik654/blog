import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: tail(6절 평균이 아니라 꼬리). 숫자는 ../../cost-per-solved-task.tsx 머리 주석의 설명용 가정이다.
 *   작은 모델 평균 생각 12,000토큰 → 0.001 + 12,500 × 2 ÷ 10⁶ = 0.026달러. 손익분기 22,750토큰(큰 모델 0.0475달러).
 *   어느 요청에서 24,000토큰 → 0.001 + 24,500 × 2 ÷ 10⁶ = 0.050달러 > 0.0475달러.
 *   같은 질문을 반복해도 생각 토큰이 최대 9.7배 흔들렸다는 보고는 가격 역전 연구(저자 평가, 초록)이다.
 */

const AVG = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "avg", label: "평균", role: "생각 12,000토큰", x: C[0], y: R[0], tone });
const LINE = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "line", label: "손익분기", role: "생각 22,750토큰", x: C[1], y: R[0], tone });

export const COST_TAIL_SHORT: ShortExplainerSpec = {
  id: "cost-tail",
  tag: "과제당 비용 · 꼬리",
  question: "평균은 싼데 어떤 요청이 큰 모델보다 비싸질까?",
  scenes: [
    {
      label: "평균",
      title: "평균 12,000토큰이면 0.026달러입니다",
      subtitle: "앞 절의 계산",
      diagram: {
        nodes: [AVG()],
        marks: [{ x: 144, y: R[1] + 24, text: "한 건 0.026달러", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "생각이 늘 12,000이라는 가정", tone: "warn", anchor: "middle" }],
        highlight: ["avg"],
      },
      takeaway: "평균으로는 작은 모델이 **싸 보입니다**",
      narration: "생각이 늘 12,000토큰이라고 놓으면 작은 모델의 한 건은 0.026달러라서 큰 모델보다 쌉니다.",
      mentions: ["평균", "0.026달러"],
    },
    {
      label: "문턱",
      title: "22,750토큰이 뒤집히는 문턱입니다",
      subtitle: "큰 모델 0.0475달러와 같아지는 곳",
      diagram: {
        nodes: [AVG("muted"), LINE()],
        edges: [{ from: "avg", to: "line", dir: "none" }],
        marks: [{ x: 144, y: R[1] + 24, text: "넘으면 큰 모델보다 비쌈", tone: "warn", anchor: "middle" }],
        highlight: ["line"],
      },
      takeaway: "**손익분기**가 문턱이라 넘으면 값이 뒤집힙니다",
      narration: "작은 모델의 생각이 22,750토큰을 넘으면 그 요청은 큰 모델의 0.0475달러보다 비싸집니다. 평균과 문턱 사이가 여유입니다.",
      mentions: ["손익분기", "22,750"],
    },
    {
      label: "한 요청",
      title: "어느 요청이 24,000토큰을 쓰면",
      subtitle: "같은 질문도 매번 다르게 흔들립니다",
      diagram: {
        nodes: [AVG("muted"), LINE("muted"), { id: "one", label: "느린 요청", role: "생각 24,000토큰", x: C[0], y: R[1], tone: "warn" }, { id: "cost", label: "한 건 0.050달러", role: "큰 모델보다 비쌈", x: C[1], y: R[1], tone: "warn" }],
        edges: [{ from: "one", to: "cost", dir: "none" }],
        marks: [{ x: 144, y: R[2] + 24, text: "반복 실행에도 최대 9.7배 흔들림", tone: "muted", anchor: "middle" }, { x: 144, y: R[3] + 24, text: "(저자 평가, 초록만 읽음)", tone: "muted", anchor: "middle" }],
        highlight: ["one", "cost"],
      },
      takeaway: "평균이 싸도 **한 요청**은 문턱을 넘습니다",
      narration: "평균이 12,000이어도 느린 요청 하나에서 생각이 24,000토큰으로 늘면 0.050달러가 되어 큰 모델의 0.0475달러를 넘습니다.",
      mentions: ["느린 요청", "0.050달러"],
    },
    {
      label: "기록",
      title: "평균 말고 꼬리를 같이 적습니다",
      subtitle: "비용은 값이 아니라 분포입니다",
      diagram: {
        nodes: [
          { id: "p99", label: "상위 1퍼센트", role: "그 요청들의 비용", x: C[0], y: R[0], tone: "accent" },
          { id: "cut", label: "상한에 걸림", role: "끊기는 요청의 비율", x: C[1], y: R[0], tone: "accent" },
        ],
        marks: [{ x: 144, y: R[1] + 24, text: "평균 비용과 같이 기록", tone: "muted", anchor: "middle" }],
        highlight: ["p99", "cut"],
      },
      takeaway: "평균에 **상위 1퍼센트**와 끊긴 비율을 더합니다",
      narration: "요청 하나의 비용은 분포이니 평균 비용 옆에 상위 1퍼센트의 비용과, 출력 상한에 걸려 끊기는 비율을 같이 기록합니다.",
      mentions: ["상위 1퍼센트", "끊기는"],
    },
  ],
};
