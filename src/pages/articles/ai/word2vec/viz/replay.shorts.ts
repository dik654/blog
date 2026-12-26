import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #pairs — 같은 쌍을 다시 만드는 네 묶음(자료·경계 / 나누기·번호표 / 반경·제거 / 코드·스레드·난수)과 앞에서부터 비교하는 순서.
 * 숫자는 관찰 실행의 조건: 번호 목록 [끝,red,cat,saw,dog], 최대 반경 2, 단일 스레드, 시작 상태 0.
 */
export const W2V_REPLAY_SHORT: ShortExplainerSpec = {
  id: "w2v-replay",
  tag: "Word2Vec · 재현 기록",
  question: "두 실행의 쌍이 다르면 어디부터 비교하나?",
  scenes: [
    {
      label: "자료와 번호",
      title: "문장 자료와 번호표부터 맞춘다",
      subtitle: "첫째와 둘째 묶음",
      diagram: {
        nodes: [
          { id: "data", label: "본문 자료", role: "바이트·문장 경계", x: C[0], y: R[0], tone: "accent" },
          { id: "split", label: "번호표", role: "나누는 규칙 포함", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "data", to: "split" }],
        highlight: ["data", "split"],
      },
      takeaway: "번호열이 다르면 **반경부터 의심할 이유가 없다**",
      narration: "본문 자료와 문장 경계, 단어를 나누는 규칙과 번호표를 먼저 비교한다. 완성된 번호열이 다르면 반경 설정부터 의심할 이유가 없다.",
      mentions: ["본문 자료", "번호표"],
    },
    {
      label: "반경과 실행",
      title: "반경 규칙과 실행 조건을 비교한다",
      subtitle: "셋째와 넷째 묶음",
      diagram: {
        nodes: [
          { id: "data", label: "본문 자료", role: "바이트·문장 경계", x: C[0], y: R[0], tone: "muted" },
          { id: "split", label: "번호표", role: "나누는 규칙 포함", x: C[1], y: R[1], tone: "muted" },
          { id: "radius", label: "반경 규칙", role: "최대 2, 제거 끔", x: C[0], y: R[1], tone: "accent" },
          { id: "run", label: "실행 조건", role: "스레드 1, 상태 0", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "data", to: "radius" }, { from: "split", to: "run" }],
        highlight: ["radius", "run"],
      },
      takeaway: "코드 버전과 **난수 소비 순서**도 조건에 든다",
      narration: "반경 규칙에는 반경과 단어 제거가, 실행 조건에는 코드 버전과 스레드 구성, 난수 상태와 소비 순서가 든다.",
      mentions: ["반경 규칙", "실행 조건"],
    },
    {
      label: "건수와 방향",
      title: "쌍 수가 같아도 방향을 본다",
      subtitle: "cat→saw 두 번 ≠ saw→cat 두 번",
      diagram: {
        nodes: [
          { id: "radius", label: "반경 규칙", role: "최대 2", x: C[0], y: R[0], tone: "muted" },
          { id: "run", label: "실행 조건", role: "스레드 1", x: C[1], y: R[0], tone: "muted" },
          { id: "count", label: "쌍 수", role: "같아도 부족", x: C[0], y: R[1], tone: "warn" },
          { id: "dir", label: "방향·순서", role: "두 ID와 위치", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "radius", to: "count" }, { from: "run", to: "dir" }],
        highlight: ["count", "dir"],
      },
      takeaway: "건수가 같아도 **방향이 다르면** 다른 쌍이다",
      narration: "번호열까지 같은데 쌍 수가 다르면 위치마다 뽑은 반경을 비교한다. 쌍 수가 같아도 방향·순서가 다를 수 있다.",
      mentions: ["쌍 수", "방향·순서"],
    },
    {
      label: "해시 비교",
      title: "해시로 처음 달라진 표본을 찾는다",
      subtitle: "각 쌍의 두 ID, 위치, 순서",
      diagram: {
        nodes: [
          { id: "count", label: "쌍 수", role: "같아도 부족", x: C[0], y: R[0], tone: "muted" },
          { id: "dir", label: "방향·순서", role: "ID와 위치", x: C[1], y: R[0], tone: "muted" },
          { id: "hash", label: "쌍 해시", role: "형식 고정 기록", x: C[0], y: R[1], tone: "base" },
          { id: "first", label: "첫 차이", role: "표본을 열어 봄", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "hash", to: "first" }],
        highlight: ["hash", "first"],
      },
      takeaway: "처음 달라진 표본을 열어 보면 **원인이 좁혀진다**",
      narration: "각 쌍의 두 ID, 위치, 순서를 정해진 형식으로 기록해 쌍 해시를 비교하고, 첫 차이가 난 표본을 열어 본다.",
      mentions: ["쌍 해시", "첫 차이"],
    },
  ],
};
