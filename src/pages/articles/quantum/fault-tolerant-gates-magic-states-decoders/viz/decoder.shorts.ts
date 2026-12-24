import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: decoder(디코더가 밀리면)와 reaction. 실험값은 거리 5, 주기 1.1 µs, 평균 지연 63 µs(저자 보고).
 * 추정서 가정의 반응 시간은 10 µs.
 */
export const FTQC_DECODER_SHORT: ShortExplainerSpec = {
  id: "ftqc-decoder-backlog",
  tag: "결함 허용 계산",
  question: "디코더가 칩보다 느리면 무슨 일이 생길까?",
  scenes: [
    {
      label: "칩",
      title: "칩이 주기마다 신드롬을 쏟아냅니다",
      subtitle: "검사 값이 매번 나옵니다",
      diagram: {
        nodes: [{ id: "chip", label: "큐비트 칩", role: "주기마다 검사 측정", x: C[0], y: R[0], w: 284, tone: "accent" }],
        marks: [{ x: 144, y: 130, text: "주기 1.1 µs(실험)", tone: "muted", anchor: "middle" }],
        highlight: ["chip"],
      },
      takeaway: "**큐비트 칩**이 주기마다 검사 값을 냅니다",
      narration: "표면 부호 칩은 주기마다 모든 검사 큐비트를 측정합니다. 한 실험의 주기는 1.1 마이크로초였습니다.",
      mentions: ["큐비트 칩"],
    },
    {
      label: "디코더",
      title: "고전 디코더가 신드롬을 받습니다",
      subtitle: "어디가 틀렸는지 추정합니다",
      diagram: {
        nodes: [
          { id: "chip", label: "큐비트 칩", role: "주기마다 검사 측정", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "dec", label: "디코더", role: "고전 컴퓨터", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "chip", to: "dec", label: "신드롬" }],
        pulses: [{ from: "chip", to: "dec", kind: "payload" }],
        highlight: ["dec"],
      },
      takeaway: "**디코더**가 신드롬에서 틀린 자리를 찾습니다",
      narration: "칩 옆의 고전 컴퓨터가 바뀐 검사들의 좌표를 받아 어느 큐비트가 틀렸는지 추정합니다.",
      mentions: ["디코더", "신드롬"],
    },
    {
      label: "보정",
      title: "추정한 보정을 칩으로 돌려보냅니다",
      subtitle: "되돌림은 기록으로도 가능합니다",
      diagram: {
        nodes: [
          { id: "chip", label: "큐비트 칩", role: "주기마다 검사 측정", x: C[0], y: R[0], w: 284, tone: "base" },
          { id: "dec", label: "디코더", role: "고전 컴퓨터", x: C[0], y: R[1], w: 284, tone: "base" },
        ],
        edges: [{ from: "chip", to: "dec", label: "신드롬" }, { from: "dec", to: "chip", label: "보정", dashed: true, labelSide: "flip" }],
        pulses: [{ from: "dec", to: "chip", kind: "request" }],
        highlight: ["chip"],
      },
      takeaway: "**보정**이 칩으로 돌아가 오류를 되돌립니다",
      narration: "디코더가 낸 보정 값이 칩으로 돌아가 틀린 큐비트를 되돌립니다. 속도가 맞으면 이 고리가 계속 돕니다.",
      mentions: ["보정"],
    },
    {
      label: "밀림",
      title: "처리가 생성보다 느리면 대기열이 쌓입니다",
      subtitle: "1.1배만 느려도 100만 주기에 9만 주기분",
      diagram: {
        nodes: [
          { id: "chip", label: "큐비트 칩", role: "1.0 µs마다 하나", x: C[0], y: R[0], w: 284, tone: "muted" },
          { id: "dec", label: "디코더", role: "1.1 µs마다 하나", x: C[0], y: R[1], w: 284, tone: "muted" },
          { id: "queue", label: "대기열", role: "쌓임(가정)", x: C[0], y: R[2], w: 284, tone: "warn" },
        ],
        edges: [{ from: "chip", to: "dec", label: "신드롬" }, { from: "dec", to: "queue", label: "밀림" }],
        pulses: [{ from: "chip", to: "dec", kind: "payload" }],
        highlight: ["queue"],
      },
      takeaway: "처리가 느리면 **대기열**이 끝없이 쌓입니다",
      narration: "설명용 가정으로 디코더가 1.1 마이크로초에 하나, 칩이 1.0마이크로초에 하나를 내면 100만 주기 뒤 약 9만 주기분의 밀림이 쌓입니다.",
      mentions: ["대기열", "밀림"],
    },
    {
      label: "분기",
      title: "T를 소비하는 지점마다 답을 기다립니다",
      subtitle: "측정 결과가 보정을 정합니다",
      diagram: {
        nodes: [
          { id: "dec", label: "디코더", role: "고전 컴퓨터", x: C[1], y: R[0], tone: "muted" },
          { id: "br", label: "분기 지점", role: "다음 게이트를 고름", x: C[0], y: R[1], tone: "accent" },
          { id: "wait", label: "반응 시간", role: "추정서 가정 10 µs", x: C[1], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "dec", to: "br", label: "답" }, { from: "br", to: "wait", dir: "none" }],
        pulses: [{ from: "dec", to: "br", kind: "request" }],
        marks: [{ x: 144, y: 240, text: "실험 지연 63 µs(거리 5)", tone: "muted", anchor: "middle" }],
        highlight: ["br", "wait"],
      },
      takeaway: "**분기 지점**마다 디코더의 답을 기다립니다",
      narration: "매직 상태를 소비한 결과가 0인지 1인지에 따라 다음 게이트가 달라집니다. 이 왕복이 반응 시간이고 추정서는 10마이크로초로 가정합니다.",
      mentions: ["분기 지점", "반응 시간"],
    },
  ],
};
