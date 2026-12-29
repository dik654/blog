import type { CategoryBook } from "./types";

// 각 장의 본문 순서와 장면의 도착지를 한 곳에서 정한다.
export const QUANTUM_READINGS = {
  measurement: [
    "qubit-amplitude-phase-measurement",
    "quantum-gates-and-reversible-circuits",
    "entanglement-no-cloning-teleportation",
  ],
  circuitIndex: [
    "interference-and-first-quantum-algorithms",
    "quantum-fourier-transform-and-phase-estimation",
    "shor-algorithm-circuit-and-cost",
  ],
  errors: [
    "qubit-hardware-metrics-and-platforms",
    "quantum-error-correction-surface-code",
  ],
  deviceIndex: [
    "fault-tolerant-gates-magic-states-decoders",
    "reading-quantum-resource-estimates",
  ],
} as const;

export const QUANTUM_BOOK: CategoryBook = {
  category: "quantum",
  chapterNumbering: "book",
  title: "큐비트의 측정 결과로 읽는 양자 기초",
  description: "화면에 0과 1이 찍혔다. 1이 나온 횟수만 보고 오류를 셀 수 있을까? 먼저 큐비트를 어떻게 준비하고 읽었는지 살핀다. 그다음에는 기대한 값이 따로 적힌 장치 기록을 읽는다.",
  goals: [
    { goal: "같은 큐비트를 준비해도 측정값이 달라지는 이유를 알고 싶다", volume: "circuits" },
    { goal: "어떤 측정값을 오류로 세는지 알고 싶다", volume: "devices" },
  ],
  volumes: [
    {
      id: "circuits",
      title: "회로에서 읽은 0과 1",
      question: "같은 방법으로 준비한 큐비트에서 매번 같은 값이 나올까?",
      howToRead: [
        "큐비트를 매번 새로 준비한 뒤 한 번씩 잰다. 한 번 읽은 값과 여러 번 기록한 결과를 구별한다.",
        "두 큐비트를 함께 잰 기록에서는 같은 차례에 나온 두 값을 한 줄에 적는다.",
      ],
      guides: [{ kind: "article", route: "quantum/" + QUANTUM_READINGS.measurement[0], label: "큐비트 하나를 재면 무엇이 남을까?" }],
      parts: [{
        id: "outcomes",
        title: "하나씩 읽은 값과 짝지어 읽은 값",
        summary: "한 번에 읽은 값이 몇 개인지 확인하고, 같은 조건에서 얻은 기록을 모은다.",
        chapters: [
          {
            id: "measurement",
            title: "큐비트를 준비하고 측정하는 과정",
            summary: "큐비트 하나에서 나온 값을 회로별로 비교한 다음, 두 큐비트를 함께 잰 기록을 읽는다.",
            opening: "big-picture",
            source: { kind: "list", main: QUANTUM_READINGS.measurement },
          },
          {
            id: "circuit-index",
            title: "회로 편에서 이어 읽을 세 글",
            summary: "1장 다음에 읽을 글을 2.1절부터 2.3절까지 순서대로 찾는다.",
            source: { kind: "list", main: QUANTUM_READINGS.circuitIndex },
          },
        ],
      }],
    },
    {
      id: "devices",
      title: "장치에 남은 오류 기록",
      question: "측정값이 1인 기록을 언제 오류로 셀까?",
      howToRead: [
        "점검할 때 기대한 값과 실제로 읽은 값을 나란히 놓는다. 몇 번을 점검했는지도 함께 적는다.",
        "처음 관측한 값과 정정 뒤에 보고한 결과를 구분한다.",
      ],
      guides: [{ kind: "article", route: "quantum/" + QUANTUM_READINGS.errors[0], label: "장치 점검표에서 무엇을 확인할까?" }],
      parts: [{
        id: "records",
        title: "기대한 값과 실제 기록",
        summary: "점검 기록에서 기대한 값과 다른 경우를 찾고, 정정 결과가 적힌 곳을 확인한다.",
        chapters: [
          {
            id: "errors",
            title: "장치의 오류율과 정정 결과",
            summary: "같은 조건으로 점검한 횟수와 오류 건수를 확인한 다음 정정 결과를 따로 읽는다.",
            opening: "practice",
            requires: ["measurement"],
            source: { kind: "list", main: QUANTUM_READINGS.errors },
          },
          {
            id: "device-index",
            title: "장치 편에서 이어 읽을 두 글",
            summary: "3장 다음에 읽을 글을 4.1절과 4.2절에서 찾는다.",
            source: { kind: "list", main: QUANTUM_READINGS.deviceIndex },
          },
        ],
      }],
    },
  ],
};
