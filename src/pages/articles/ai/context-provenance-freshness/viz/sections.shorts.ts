import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #conflict — ACL → validity → source priority·revision 순서. .92·.81·날짜는 본문 값이다. */
export const CTXPROV_CONFLICT: ShortExplainerSpec = {
  id: "ctxprov-conflict",
  tag: "충돌 해결",
  question: "어느 판을 고를까?",
  scenes: [
    {
      label: "후보",
      title: "비슷한 쪽이 옛 판일 수 있다",
      subtitle: "v6 .92 · v7 .81",
      diagram: {
        nodes: [
          { id: "v6", label: "policy-v6", role: "유사도 .92", x: C[0], y: R[0], tone: "warn" },
          { id: "v7", label: "policy-v7", role: "유사도 .81", x: C[1], y: R[1], tone: "accent" },
        ],
        highlight: ["v6", "v7"],
      },
      takeaway: "**policy-v6**가 질문과 더 비슷하다",
      narration: "검색 결과에 policy-v6와 policy-v7이 함께 올라온다. 문구는 옛 판 쪽이 질문과 더 가깝다.",
      mentions: ["policy-v6", "policy-v7"],
    },
    {
      label: "권한·날짜",
      title: "권한과 유효 시점을 먼저 거른다",
      subtitle: "ACL → validity",
      diagram: {
        nodes: [
          { id: "v6", label: "policy-v6", role: "7월 31일까지", x: C[0], y: R[0], tone: "muted" },
          { id: "v7", label: "policy-v7", role: "8월 1일부터", x: C[1], y: R[1], tone: "base" },
          { id: "gate", label: "권한·유효 검사", role: "8월 15일 기준", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "v7", to: "gate" }],
        pulses: [{ from: "v7", to: "gate", kind: "request" }],
        highlight: ["gate"],
      },
      takeaway: "**권한·유효 검사**에서 v6가 빠진다",
      narration: "8월 15일에는 v6의 유효기간이 끝났으므로 권한·유효 검사를 지나는 것은 v7이다.",
      mentions: ["권한·유효 검사"],
    },
    {
      label: "정본",
      title: "남은 것에서 정본과 revision을 따진다",
      subtitle: "유사도는 그 뒤에만",
      diagram: {
        nodes: [
          { id: "v6", label: "policy-v6", role: "7월 31일까지", x: C[0], y: R[0], tone: "muted" },
          { id: "v7", label: "policy-v7", role: "8월 1일부터", x: C[1], y: R[1], tone: "base" },
          { id: "gate", label: "권한·유효 검사", role: "8월 15일 기준", x: C[1], y: R[2], tone: "base" },
          { id: "pick", label: "정본 선택", role: "v7을 넣음", x: C[1], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "v7", to: "gate" }, { from: "gate", to: "pick" }],
        pulses: [{ from: "gate", to: "pick", kind: "request" }],
        highlight: ["pick"],
      },
      takeaway: "**정본 선택**은 우선순위와 revision이 정한다",
      narration: "걸러 낸 뒤에는 source 우선순위를 먼저 보고 revision 순서를 따져 정본 선택을 끝낸다. 유사도는 gate를 통과한 조각의 순위에만 쓴다.",
      mentions: ["정본 선택"],
    },
  ],
};

/** 본문 대응: #release — 거꾸로 따라가기, index 갱신 중 v6·v7 공존, tenant 섞임의 세 검사. */
export const CTXPROV_RELEASE: ShortExplainerSpec = {
  id: "ctxprov-release",
  tag: "배포 전 점검",
  question: "무엇을 확인할까?",
  scenes: [
    {
      label: "거슬러",
      title: "인용에서 원문 판까지 되짚는다",
      subtitle: "citation → entity",
      diagram: {
        nodes: [
          { id: "cite", label: "최종 인용", role: "답에 붙은 것", x: C[0], y: R[0], tone: "base" },
          { id: "src", label: "원문과 판", role: "revision까지", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "cite", to: "src" }],
        pulses: [{ from: "cite", to: "src", kind: "request" }],
        highlight: ["src"],
      },
      takeaway: "**최종 인용**은 원문 판에 닿아야 한다",
      narration: "답의 최종 인용을 따라 거슬러 올라가 원문과 판까지 도착하는지 본다.",
      mentions: ["최종 인용", "원문과 판"],
    },
    {
      label: "갱신 중",
      title: "옛 판과 새 판이 섞여 검색돼도 본다",
      subtitle: "index 갱신 중",
      diagram: {
        nodes: [
          { id: "cite", label: "최종 인용", role: "답에 붙은 것", x: C[0], y: R[0], tone: "base" },
          { id: "src", label: "원문과 판", role: "revision까지", x: C[1], y: R[1], tone: "base" },
          { id: "both", label: "v6·v7 함께", role: "v7이어야 함", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "cite", to: "src" }],
        highlight: ["both"],
      },
      takeaway: "**v6·v7 함께** 와도 v7을 골라야 한다",
      narration: "index를 갱신하는 동안 v6·v7 함께 검색되는 fixture를 만들고 v7이 골라지는지 확인한다.",
      mentions: ["v6·v7 함께"],
    },
    {
      label: "격리",
      title: "다른 tenant의 조각은 섞이지 않는다",
      subtitle: "tenant A ↔ B",
      diagram: {
        nodes: [
          { id: "cite", label: "최종 인용", role: "답에 붙은 것", x: C[0], y: R[0], tone: "base" },
          { id: "src", label: "원문과 판", role: "revision까지", x: C[1], y: R[1], tone: "base" },
          { id: "both", label: "v6·v7 함께", role: "v7이어야 함", x: C[1], y: R[2], tone: "base" },
          { id: "tenant", label: "tenant B 조각", role: "A 요청엔 없음", x: C[0], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "cite", to: "src" }],
        highlight: ["tenant"],
      },
      takeaway: "**tenant B 조각**은 A의 답에 없어야 한다",
      narration: "tenant A의 요청에 tenant B 조각이 섞여 들어오지 않는지도 검사한다.",
      mentions: ["tenant B 조각"],
    },
  ],
};
