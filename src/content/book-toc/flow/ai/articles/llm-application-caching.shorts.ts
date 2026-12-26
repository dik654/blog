import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 장면 1 problem, 장면 2 cache-taxonomy, 장면 3 semantic-threshold, 장면 4 cache-key-ttl-staleness,
// 장면 5 hit-miss-rate, 장면 6 warming-eviction
/**
 * 글 머리 큰 그림: ai/llm-application-caching (4권 13장 13.2).
 * 질문 하나: 비슷한 질문에 답을 다시 써도 될까?
 * 구체물: 요청 하나(글의 새 환불 질문, 저장된 질문과 유사도 0.97, 기준 0.95). 장 그림과 같은 분홍 원·C0·R0이다.
 * 장 그림의 칸 "응답 캐시"(C1·R1)를 확대한 것이라 zoom.origin이 그 칸 가운데(222, 99)다.
 */
const ZOOM = { path: ["4권 만들기", "호출 운영", "응답 캐시"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");
const D = (d: ShortDiagram): ShortDiagram => ({ ...d, zoom: ZOOM });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-llm-cache",
  tag: "13.2 응답 캐시",
  question: "답을 다시 써도 될까?",
  scenes: [
    {
      label: "비슷한 질문",
      title: "글자는 달라도 0.97이면 저장한 답을 준다",
      subtitle: "검색과 LLM 호출을 건너뛴다",
      diagram: D({
        nodes: [REQ("새 환불 질문"), N("store", "저장한 답", "환불 질문", C[1], R[0], "store"), N("hit", "뜻이 같음", "0.97 ≥ 0.95", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "store" }, { from: "store", to: "hit" }],
        pulses: [{ from: "store", to: "hit", kind: "payload" }],
        highlight: ["store", "hit"],
      }),
      takeaway: "**뜻이 같음**이면 **저장한 답**을 돌려준다",
      narration: "요청 하나는 저장한 답의 질문과 글자가 다르지만 유사도가 0.97이다. 기준 0.95를 넘어 뜻이 같음으로 판정하고 저장한 답을 돌려준다.",
      mentions: ["요청 하나", "저장한 답", "뜻이 같음"],
    },
    {
      label: "다섯 종류",
      title: "무엇을 저장하느냐로 다섯 갈래다",
      subtitle: "응답·검색·embedding·도구",
      diagram: D({
        nodes: [REQ("새 환불 질문"), N("ans", "응답 캐시", "LLM 호출 생략", C[0], R[1], "accent"), N("pre", "앞단 캐시", "검색·벡터·도구", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "ans" }, { from: "req", to: "pre" }],
        highlight: ["ans", "pre"],
      }),
      takeaway: "**응답 캐시**와 **앞단 캐시**는 건너뛰는 일이 다르다",
      narration: "요청 하나를 처리할 때 응답 캐시는 LLM 호출 자체를 건너뛴다. 검색 결과, embedding, 도구 결과를 저장하는 앞단 캐시는 그 일부 작업만 건너뛴다.",
      mentions: ["요청 하나", "응답 캐시", "앞단 캐시"],
    },
    {
      label: "기준",
      title: "기준을 낮추면 맞음과 틀림이 함께 는다",
      subtitle: "서울 인구와 서울 면적",
      diagram: D({
        nodes: [REQ("새 환불 질문"), N("ans", "응답 캐시", "LLM 호출 생략", C[0], R[1]), N("th", "유사도 기준", "0.95", C[0], R[2], "accent"), N("bad", "뜻 다른 질문", "오답 위험", C[1], R[2], "warn")],
        edges: [{ from: "req", to: "ans" }, { from: "ans", to: "th" }, { from: "th", to: "bad" }],
        highlight: ["th", "bad"],
      }),
      takeaway: "**유사도 기준**은 오답률과 함께 고른다",
      narration: "유사도 기준을 낮추면 hit이 늘지만 뜻 다른 질문까지 묶인다. 서울 인구와 서울 면적은 문장이 비슷해도 정답이 다르다.",
      mentions: ["유사도 기준", "뜻 다른 질문"],
    },
    {
      label: "낡음",
      title: "열쇠와 수명이 틀리면 낡은 답이 온다",
      subtitle: "key·TTL·무효화",
      diagram: D({
        nodes: [REQ("새 환불 질문"), N("ans", "응답 캐시", "LLM 호출 생략", C[0], R[1]), N("key", "cache key", "model·옵션", C[1], R[1], "accent"), N("ttl", "수명 TTL", "지나면 무효", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "ans" }, { from: "ans", to: "key" }, { from: "key", to: "ttl" }],
        highlight: ["key", "ttl"],
      }),
      takeaway: "**cache key**와 **수명 TTL**이 답을 거른다",
      narration: "응답 캐시는 model과 옵션까지 담은 cache key로 찾는다. 원본이 바뀌면 지우고, 수명 TTL이 지나면 무효로 본다.",
      mentions: ["응답 캐시", "cache key", "수명 TTL"],
    },
    {
      label: "비율",
      title: "1만 건 중 6,200건이 hit이면 62%다",
      subtitle: "hit과 miss를 같은 기간에 센다",
      diagram: D({
        nodes: [REQ("새 환불 질문"), N("ans", "응답 캐시", "LLM 호출 생략", C[0], R[1]), N("rate", "hit 비율", "62%", C[0], R[2], "accent")],
        edges: [{ from: "req", to: "ans" }, { from: "ans", to: "rate" }],
        pulses: [{ from: "ans", to: "rate", kind: "payload" }],
        highlight: ["rate"],
      }),
      takeaway: "**hit 비율**만 보고 설정을 정하지 않는다",
      narration: "하루 10,000건에서 6,200건이 hit이면 hit 비율은 62%다. 기준을 낮추거나 수명을 늘리면 오르지만 오답과 낡음도 함께 는다.",
      mentions: ["hit 비율"],
    },
    {
      label: "채우고 비우기",
      title: "미리 채우고, 차면 오래 안 쓴 것부터 뺀다",
      subtitle: "warming과 LRU",
      diagram: D({
        nodes: [REQ("새 환불 질문"), N("ans", "응답 캐시", "용량 한계", C[0], R[1]), N("warm", "미리 채우기", "warming", C[1], R[1], "accent"), N("lru", "비우는 순서", "LRU", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "ans" }, { from: "warm", to: "ans" }, { from: "ans", to: "lru" }],
        highlight: ["warm", "lru"],
      }),
      takeaway: "**미리 채우기**와 **비우는 순서**는 반대 방향이다",
      narration: "트래픽이 몰리기 전에 자주 묻는 질문을 미리 채우기로 넣는다. 가득 차면 가장 오래 조회되지 않은 것부터 비우는 순서를 LRU가 정한다.",
      mentions: ["미리 채우기", "비우는 순서"],
    },
  ],
};
