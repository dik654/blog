import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: single-writer(6절, 한 문서에는 쓰는 주체를 하나만). 숫자는 Anthropic 글이 보고한 값(글의 평가 조건, 요약 도구로 읽음):
 * 채점할 사실 57개, 하나의 표에 같이 쓰면 41개 생존, 계약마다 쪽을 나눠 한 에이전트만 쓰면 57개 모두 생존.
 */
const AGENT_A = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "a", label: "에이전트 A", role, x: C[1], y: R[0], tone });
const AGENT_B = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "b", label: "에이전트 B", role, x: C[0], y: R[1], tone });
const TABLE = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "table", label: "하나의 표", role, x: C[0], y: R[0], tone });

export const MEMORY_WRITER_SHORT: ShortExplainerSpec = {
  id: "memory-single-writer",
  tag: "8장 · 쓰는 주체",
  question: "여러 에이전트가 한 표에 쓰면 무엇이 사라질까?",
  scenes: [
    {
      label: "한 표",
      title: "에이전트 A가 표에 자기 줄을 더합니다",
      subtitle: "계약 문서에서 모은 사실을 적는 표입니다",
      diagram: {
        nodes: [TABLE("사실 57개의 자리"), AGENT_A("자기 줄을 씀")],
        edges: [{ from: "a", to: "table", label: "저장" }],
        pulses: [{ from: "a", to: "table", kind: "payload" }],
        marks: [{ x: 144, y: 118, text: "계약에서 찾은 사실", anchor: "middle" }],
        highlight: ["table", "a"],
      },
      takeaway: "사실을 모아 **하나의 표**에 적습니다",
      narration: "에이전트 A가 계약 문서에서 찾은 사실을 하나의 표에 줄로 더합니다. 채점할 사실은 모두 57개입니다.",
      mentions: ["하나의 표", "에이전트 A"],
    },
    {
      label: "둘째",
      title: "에이전트 B가 같은 표를 읽습니다",
      subtitle: "A가 저장하기 전의 표입니다",
      diagram: {
        nodes: [TABLE("사실 57개의 자리"), AGENT_A("자기 줄을 씀"), AGENT_B("같은 표를 읽음")],
        edges: [{ from: "a", to: "table", dir: "none" }, { from: "b", to: "table", dir: "both", label: "읽기" }],
        pulses: [{ from: "table", to: "b", kind: "payload" }],
        highlight: ["b"],
      },
      takeaway: "**둘째 에이전트**가 같은 표를 읽고 일합니다",
      narration: "에이전트 B도 같은 표를 읽고 자기 줄을 더하는 일을 시작합니다. 두 에이전트가 한 파일을 같이 쓰는 구성이 됩니다.",
      mentions: ["에이전트 B"],
    },
    {
      label: "덮어씀",
      title: "나중 저장이 앞 저장의 줄을 지웁니다",
      subtitle: "표를 통째로 다시 쓰기 때문입니다",
      diagram: {
        nodes: [TABLE("57개 중 41개", "warn"), AGENT_A("먼저 저장함", "muted"), AGENT_B("나중에 저장함", "warn")],
        edges: [{ from: "a", to: "table", dir: "none" }, { from: "b", to: "table", label: "덮어씀" }],
        pulses: [{ from: "b", to: "table", kind: "payload" }],
        highlight: ["table"],
      },
      takeaway: "저장이 서로의 줄을 지워 **41개**만 남습니다",
      narration: "B가 A가 저장하기 전의 하나의 표를 바탕으로 다시 저장하면 A의 줄을 덮어씀이 일어납니다. 글의 측정에서는 57개 중 41개만 살아남았습니다.",
      mentions: ["하나의 표", "덮어씀", "57개 중 41개"],
    },
    {
      label: "쪽 나눔",
      title: "계약마다 쪽을 나누고 한 에이전트만 씁니다",
      subtitle: "쓰는 주체가 쪽마다 하나입니다",
      diagram: {
        nodes: [
          { id: "a", label: "에이전트 A", role: "자기 쪽만 씀", x: C[0], y: R[0] },
          { id: "pa", label: "계약 쪽 A", role: "A만 씀", x: C[1], y: R[0], tone: "store" },
          { id: "b", label: "에이전트 B", role: "자기 쪽만 씀", x: C[0], y: R[1] },
          { id: "pb", label: "계약 쪽 B", role: "B만 씀", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "a", to: "pa", label: "저장" }, { from: "b", to: "pb", label: "저장" }],
        pulses: [{ from: "a", to: "pa", kind: "payload" }, { from: "b", to: "pb", kind: "payload" }],
        highlight: ["pa", "pb"],
      },
      takeaway: "쪽마다 **쓰는 주체**가 하나라 서로 덮지 않습니다",
      narration: "표를 계약마다 쪽으로 나누고 쪽마다 한 에이전트만 쓰게 하면 저장이 서로의 줄을 건드리지 않습니다.",
      mentions: ["저장"],
    },
    {
      label: "결과",
      title: "57개가 모두 남고 조건 충족률도 올라갑니다",
      subtitle: "글의 평가 조건에서 나온 값입니다",
      diagram: {
        nodes: [
          { id: "a", label: "에이전트 A", role: "자기 쪽만 씀", x: C[0], y: R[0], tone: "muted" },
          { id: "pa", label: "계약 쪽 A", role: "A만 씀", x: C[1], y: R[0], tone: "store" },
          { id: "b", label: "에이전트 B", role: "자기 쪽만 씀", x: C[0], y: R[1], tone: "muted" },
          { id: "pb", label: "계약 쪽 B", role: "B만 씀", x: C[1], y: R[1], tone: "store" },
          { id: "res", label: "57개 모두", role: "조건 충족 100%", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "a", to: "pa", dir: "none" }, { from: "b", to: "pb", dir: "none" }, { from: "pb", to: "res" }],
        marks: [{ x: 66, y: 172, text: "72%에서 100%로", anchor: "middle" }],
        highlight: ["res"],
      },
      takeaway: "쪽을 나누자 **57개**가 모두 남았습니다",
      narration: "쪽을 나눈 구성에서는 사실이 57개 모두 살아남았고 요구 조건을 채운 비율도 72%에서 100%로 올랐습니다.",
      mentions: ["57개 모두", "72%에서 100%로"],
    },
  ],
};
