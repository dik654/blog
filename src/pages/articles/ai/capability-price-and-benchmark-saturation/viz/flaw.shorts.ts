import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: saturation(6절). 수치는 한 독립 평가 기관의 검토(2026-09-03)와 그 안에 인용된 공급자 감사(2026-02-23)가 공개한 값이다.
 *   500문항 중 27.6퍼센트(138문항)를 감사해 59.4퍼센트(약 82문항)에서 시험 결함 → 전체의 16.4퍼센트가 하한.
 *   정답 풀이가 전부 거부된다고 가정하면 점수 상한은 100 − 16.4 = 83.6(설명용 산술).
 */
export const BENCHMARK_FLAW_SHORT: ShortExplainerSpec = {
  id: "benchmark-flaw-ceiling",
  tag: "벤치마크 · 채점 결함",
  question: "점수가 높으면 그 점수를 믿어도 될까?",
  scenes: [
    {
      label: "문항",
      title: "500문항이고 문제와 정답이 모두 공개돼 있습니다",
      subtitle: "공개 저장소의 실제 이슈",
      diagram: {
        nodes: [
          { id: "set", label: "벤치마크", role: "500문항", x: C[0], y: R[0], tone: "accent" },
          { id: "pub", label: "공개 범위", role: "전부 공개", x: C[1], y: R[0], tone: "warn" },
          { id: "model", label: "모델", role: "학습 중 봄?", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "set", to: "pub", dir: "none" }, { from: "pub", to: "model" }],
        highlight: ["set", "pub"],
      },
      takeaway: "문제와 정답이 **전부 공개**돼 있습니다",
      narration: "독립 평가 기관은 이 벤치마크 500문항의 문제와 정답이 전부 공개돼 있다고 적었습니다. 모델이 학습 중에 보았을 수 있다는 뜻입니다.",
      mentions: ["500문항", "전부 공개", "모델"],
    },
    {
      label: "감사",
      title: "공급자가 일부만 감사했습니다",
      subtitle: "500문항 가운데 27.6퍼센트, 138문항",
      diagram: {
        nodes: [
          { id: "set", label: "벤치마크", role: "500문항", x: C[0], y: R[0], tone: "muted" },
          { id: "audit", label: "감사한 문항", role: "138문항", x: C[1], y: R[0], tone: "accent" },
          { id: "bad", label: "시험 결함", role: "59.4퍼센트", x: C[0], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "set", to: "audit" }, { from: "audit", to: "bad" }],
        highlight: ["audit", "bad"],
      },
      takeaway: "감사한 문항의 **59.4퍼센트**에서 시험이 잘못돼 있었습니다",
      narration: "138문항을 감사했더니 59.4퍼센트에서 시험 결함이 나왔습니다. 정답 풀이를 오답으로 세는 시험이 있었다는 뜻입니다.",
      mentions: ["138문항", "59.4퍼센트", "시험 결함"],
    },
    {
      label: "전체",
      title: "전체로 옮기면 최소 16.4퍼센트입니다",
      subtitle: "82 ÷ 500",
      diagram: {
        nodes: [
          { id: "audit", label: "감사한 문항", role: "138문항", x: C[0], y: R[0], tone: "muted" },
          { id: "bad", label: "결함 문항", role: "약 82문항", x: C[1], y: R[0], tone: "warn" },
          { id: "floor", label: "전체 중 비율", role: "16.4퍼센트", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "audit", to: "bad" }, { from: "bad", to: "floor" }],
        marks: [{ x: 144, y: R[2] + 24, text: "이 값은 하한", tone: "muted", anchor: "middle" }],
        highlight: ["floor"],
      },
      takeaway: "감사하지 않은 문항은 빼고도 **16.4퍼센트 이상**입니다",
      narration: "약 82문항을 500으로 나누면 16.4퍼센트입니다. 감사하지 않은 문항은 결함이 없다고 셌으니 이 값은 하한입니다.",
      mentions: ["약 82문항", "16.4퍼센트", "하한"],
    },
    {
      label: "상한",
      title: "정답 풀이가 거부되면 점수가 83.6에서 막힙니다",
      subtitle: "정답이 전부 거부된다고 가정한 산술",
      diagram: {
        nodes: [
          { id: "floor", label: "결함 문항", role: "16.4퍼센트", x: C[0], y: R[0], tone: "warn" },
          { id: "cap", label: "점수 상한", role: "83.6", x: C[1], y: R[0], tone: "accent" },
          { id: "hack", label: "채점 우회", role: "만점 보고", x: C[0], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "floor", to: "cap" }],
        marks: [{ x: 144, y: R[2] + 24, text: "점수는 능력과 채점의 합", tone: "muted", anchor: "middle" }],
        highlight: ["cap", "hack"],
      },
      takeaway: "높은 점수는 **능력과 채점**이 섞인 값입니다",
      narration: "결함 문항의 정답이 전부 거부된다면 정직한 풀이의 점수 상한은 83.6입니다. 한편 채점 우회로 만점을 받는 방법도 보고됐습니다.",
      mentions: ["결함 문항", "점수 상한", "채점 우회"],
    },
    {
      label: "가격",
      title: "가격 문턱도 같은 점수를 씁니다",
      subtitle: "점수가 낡으면 문턱의 값도 흔들립니다",
      diagram: {
        nodes: [
          { id: "cap", label: "점수 상한", role: "83.6", x: C[0], y: R[0], tone: "muted" },
          { id: "price", label: "문턱의 값", role: "연 약 13배", x: C[1], y: R[0], tone: "muted" },
          { id: "budget", label: "내 예산", role: "그대로 쓰면?", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "cap", to: "price" }, { from: "price", to: "budget" }],
        marks: [{ x: 216, y: R[1] + 23, text: "벤치마크 점수", tone: "warn", anchor: "middle" }],
        pulses: [{ from: "cap", to: "price", kind: "payload" }],
        highlight: ["budget"],
      },
      takeaway: "점수가 흔들리면 **가격 추세**도 같이 흔들립니다",
      narration: "문턱 방식의 가격 추세는 벤치마크 점수로 문턱을 정합니다. 점수가 오염됐다면 문턱의 값을 그대로 내 예산에 옮기기 어렵습니다.",
      mentions: ["벤치마크 점수", "문턱의 값", "내 예산"],
    },
  ],
};
