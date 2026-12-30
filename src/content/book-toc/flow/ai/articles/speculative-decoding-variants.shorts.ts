// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 structure, 장면 5 why-components, 장면 6 names
// 장면 7 request-trace, 장면 8 variants, 장면 9 layer-skip, 장면 10 mtp, 장면 11 suffix, 장면 12 cost
// 장면 13 correctness, 장면 14 boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/speculative-decoding-variants. 장 흐름(chapter:inside-one-step)의 "읽기·생성" 칸에서 갈라지는 글. 후보 R·A·Y 하나가 절을 지나며 만드는 곳과 모양이 바뀐다. */
const ZOOM = { path: ["2권 추론", "서버 한 대", "한 스텝 안", "읽기·생성"], origin: { x: 66, y: 99 } } as const;

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const D = (nodes: ShortNode[], from: string, to: string, highlight: string[], links: ShortDiagram["edges"] = []): ShortDiagram => ({ nodes, edges: [{ from, to }, ...links], pulses: [{ from, to, kind: "payload" }], highlight, zoom: ZOOM });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-spec-variants",
  tag: "2장 곁가지",
  question: "후보는 어디서 올까?",
  scenes: [
    {
      label: "갈라짐",
      title: "R·A·Y 세 후보를 한 번에 검사한다",
      subtitle: "읽기·생성에서 갈라짐",
      diagram: D([N("cand", "후보 RAY", "R·A·Y", 0, 0, "accent"), N("big", "큰 모델", "한 번 검증", 0, 1, "base")], "cand", "big", ["cand", "big"]),
      takeaway: "**후보 RAY**를 큰 모델 한 번이 확인한다",
      narration: "답을 한 토큰씩 쓰던 자리에서 값싼 부품이 후보 RAY를 쓰고 큰 모델이 한 번에 검사한다. 후보를 누가 어떻게 만들지가 질문이다.",
      mentions: ["후보 RAY", "큰 모델"],
    },
    {
      label: "순서",
      title: "세 번 실행이 검증 한 번이 될 수 있다",
      subtitle: "2절 · 기다림",
      diagram: D([N("cand", "후보 RAY", "R·A·Y", 0, 0, "accent"), N("big", "큰 모델", "한 번 검증", 0, 1, "base"), N("time", "회차 시간", "준비·검증·정리", 1, 1, "base")], "big", "time", ["time"]),
      takeaway: "**회차 시간**에는 후보를 준비하고 기록을 정리하는 시간도 든다",
      narration: "후보를 미리 놓으면 큰 모델은 세 위치를 한꺼번에 계산한다. 이득은 확정 수와 후보 준비, 검증, 기록 정리를 합친 회차 시간에 달려 있다.",
      mentions: ["회차 시간", "큰 모델"],
    },
    {
      label: "작은 사례",
      title: "셋이 연속으로 맞으면 모두 붙인다",
      subtitle: "3절 · RAY",
      diagram: D([N("cand", "후보 RAY", "R·A·Y", 0, 0, "accent"), N("big", "큰 모델", "한 번 검증", 0, 1, "base"), N("time", "회차 시간", "준비·검증·정리", 1, 1, "base"), N("out", "확정 글", "R·A·Y", 1, 0, "accent")], "big", "out", ["out"]),
      takeaway: "**확정 글**에 R·A·Y가 붙는다",
      narration: "앞에서 보관한 점수와 큰 모델의 이번 계산으로 R·A·Y를 확인한다. RA 다음에 X를 고르면 세 후보 중 R과 A까지만 확정 글에 남긴다.",
      mentions: ["확정 글", "큰 모델"],
    },
    {
      label: "갈래",
      title: "한 줄 대신 갈래로 펼친다",
      subtitle: "4절 · 버리는 손실",
      diagram: D([N("cand", "후보 갈래", "일곱 자리", 0, 0, "accent"), N("big", "큰 모델", "한 번 검증", 0, 1, "base"), N("time", "회차 시간", "준비·검증·정리", 1, 1, "base"), N("out", "확정 글", "R·A·Y", 1, 0, "accent")], "cand", "big", ["cand"]),
      takeaway: "**후보 갈래**는 자리를 일곱으로 늘린다",
      narration: "한 줄 후보는 첫 오답 뒤를 잃는다. R 뒤에 A·B, 그 아래 X·Y를 둔 후보 갈래는 일곱 자리를 계산한다.",
      mentions: ["후보 갈래"],
    },
    {
      label: "선택 두 곳",
      title: "출처와 모양을 따로 고른다",
      subtitle: "5절 · 바꿀 곳",
      diagram: D([N("cand", "후보 갈래", "일곱 자리", 0, 0, "accent"), N("big", "큰 모델", "한 번 검증", 0, 1, "base"), N("time", "회차 시간", "준비·검증·정리", 1, 1, "base"), N("out", "확정 글", "R·A·Y", 1, 0, "accent"), N("src", "출처", "모델·과거 글", 0, 2, "base"), N("shape", "모양", "한 줄·갈래", 1, 2, "base")], "src", "shape", ["src", "shape"]),
      takeaway: "**출처**와 모양이 바뀌고 검증은 남는다",
      narration: "후보의 출처와 모양은 바꿀 수 있지만 큰 모델의 확인은 남는다.",
      mentions: ["출처", "큰 모델", "모양"],
    },
    {
      label: "이름",
      title: "이 과정이 추측 디코딩이다",
      subtitle: "6절 · 역할",
      diagram: D([N("cand", "후보 갈래", "일곱 자리", 0, 0, "accent"), N("big", "큰 모델", "한 번 검증", 0, 1, "base"), N("time", "회차 시간", "준비·검증·정리", 1, 1, "base"), N("out", "확정 글", "R·A·Y", 1, 0, "accent"), N("src", "초안", "draft", 0, 2, "base"), N("shape", "수락", "acceptance", 1, 2, "base")], "big", "shape", ["src", "shape"]),
      takeaway: "**초안**을 만들고 수락한다",
      narration: "후보를 싸게 만드는 단계가 초안(draft), 통과가 수락(acceptance)이다.",
      mentions: ["초안", "수락"],
    },
    {
      label: "일곱 후보",
      title: "RAY 한 경로만 확정한다",
      subtitle: "7절 · KV 이동",
      diagram: D([N("cand", "후보 갈래", "일곱 자리", 0, 0, "accent"), N("big", "큰 모델", "한 번 검증", 0, 1, "base"), N("out", "확정 글", "R·A·Y", 1, 0, "accent"), N("src", "초안", "draft", 0, 2, "base"), N("shape", "수락", "acceptance", 1, 2, "base"), N("kv", "KV 기록", "4·5·6", 1, 1, "store")], "big", "kv", ["kv"]),
      takeaway: "**KV 기록**은 승인 경로만 남긴다",
      narration: "후보 일곱 자리를 한 번 검증하면 R→A→Y가 선택된다. 그 KV 기록만 [4,5,6]으로 모은다.",
      mentions: ["KV 기록"],
    },
    {
      label: "변형",
      title: "비용을 줄이는 곳이 저마다 다르다",
      subtitle: "8절 · 세 갈래",
      diagram: D([N("cand", "후보 갈래", "일곱 자리", 0, 0, "accent"), N("big", "큰 모델", "한 번 검증", 0, 1, "base"), N("out", "확정 글", "R·A·Y", 1, 0, "accent"), N("shape", "수락", "acceptance", 1, 2, "base"), N("kv", "KV 기록", "4·5·6", 1, 1, "store"), N("var", "변형 셋", "앞층·MTP·검색", 0, 2, "base")], "cand", "big", ["var"]),
      takeaway: "**변형** 셋은 RAY로 견준다",
      narration: "앞층, 미래 예측 부품, 검색이 저마다 다른 비용을 줄이는 변형이다.",
      mentions: ["변형", "변형 셋"],
    },
    {
      label: "앞층",
      title: "같은 모델의 앞층이 초안을 낸다",
      subtitle: "9절 · LayerSkip",
      diagram: D([N("cand", "후보 갈래", "일곱 자리", 0, 0, "accent"), N("big", "큰 모델", "한 번 검증", 0, 1, "base"), N("out", "확정 글", "R·A·Y", 1, 0, "accent"), N("shape", "수락", "acceptance", 1, 2, "base"), N("kv", "KV 기록", "4·5·6", 1, 1, "store"), N("var", "앞층 상태", "저장·재사용", 0, 2, "store")], "var", "shape", ["var"]),
      takeaway: "**앞층 상태**를 뒤층이 이어받는다",
      narration: "4층 모델의 첫 1층이 A·Y를 내고 그 앞층 상태를 저장해 뒤 3층이 검증한다. 가정한 층 수다.",
      mentions: ["앞층 상태"],
    },
    {
      label: "MTP",
      title: "고른 토큰을 다시 넣어 다음을 낸다",
      subtitle: "10절 · 순차 모듈",
      diagram: D([N("cand", "후보 갈래", "일곱 자리", 0, 0, "accent"), N("big", "큰 모델", "한 번 검증", 0, 1, "base"), N("out", "확정 글", "R·A·Y", 1, 0, "accent"), N("shape", "수락", "acceptance", 1, 2, "base"), N("kv", "KV 기록", "4·5·6", 1, 1, "store"), N("var", "MTP 모듈", "상태+토큰", 0, 2, "base")], "var", "shape", ["var"]),
      takeaway: "**MTP 모듈**은 차례로 후보를 낸다",
      narration: "MTP 모듈은 앞 깊이 상태와 방금 고른 토큰을 합쳐 그다음 후보를 낸다.",
      mentions: ["MTP 모듈"],
    },
    {
      label: "검색",
      title: "과거 글에서 후보를 꺼낸다",
      subtitle: "11절 · suffix",
      diagram: D([N("cand", "후보 갈래", "일곱 자리", 0, 0, "accent"), N("big", "큰 모델", "한 번 검증", 0, 1, "base"), N("out", "확정 글", "R·A·Y", 1, 0, "accent"), N("shape", "수락", "acceptance", 1, 2, "base"), N("kv", "KV 기록", "4·5·6", 1, 1, "store"), N("var", "과거 글", "8개 빈도", 0, 2, "store")], "var", "shape", ["var"]),
      takeaway: "**과거 글**의 빈도가 후보를 만든다",
      narration: "과거 글 8개에서 R 뒤 A가 6번이다. 빈도로 A·Y·B·Y를 꺼내지만 수락 확률은 아니다.",
      mentions: ["과거 글", "수락"],
    },
    {
      label: "시간 장부",
      title: "기준 시간이 1이면 평균 확정 수를 회차 시간으로 나눈다",
      subtitle: "12절 · 평소 한 토큰 시간을 1로 둔다",
      diagram: D([N("cand", "후보 갈래", "일곱 자리", 0, 0, "accent"), N("big", "큰 모델", "한 번 검증", 0, 1, "base"), N("out", "확정 글", "R·A·Y", 1, 0, "accent"), N("shape", "평균 확정 수", "1.85개", 1, 2, "base"), N("var", "회차 시간", "1.016 · 2.016", 0, 2, "store"), N("time", "속도 비", "1.82 · 0.92", 1, 1, "warn")], "var", "time", ["time", "shape", "var"], [{ from: "shape", to: "time" }]),
      takeaway: "**속도 비**가 1보다 커야 이득이다",
      narration: "평소 한 토큰 시간을 1로 둔다. 평균 1.85개를 확정해도 회차 시간이 1.016이면 속도 비는 약 1.82배, 2.016이면 약 0.92배다. 가정값이다.",
      mentions: ["속도 비"],
    },
    {
      label: "출력 규칙",
      title: "빨라져도 분포를 지키는지 본다",
      subtitle: "13절 · 매번 B만 제안한다고 가정한다",
      diagram: D([N("cand", "제안", "매번 B", 0, 0, "accent"), N("big", "큰 모델", "A .7 B .3", 0, 1, "base"), N("out", "수락 조건", "확률 > .2", 1, 0, "store"), N("rule", "출력 분포", "매번 B만 나옴", 1, 1, "warn")], "out", "rule", ["rule"], [{ from: "cand", to: "out" }, { from: "big", to: "out" }]),
      takeaway: "**출력 분포**는 따로 확인한다",
      narration: "원래 출력 분포는 A가 .7, B가 .3이다. 항상 B를 제안하고 확률 .2를 넘는 후보를 그대로 받으면 매번 B만 나온다.",
      mentions: ["출력 분포"],
    },
    {
      label: "결론",
      title: "줄일 것은 큰 모델의 순차 실행이다",
      subtitle: "14절 · 세 수",
      diagram: D([N("cand", "후보 RAY", "R·A·Y", 0, 0, "accent"), N("big", "큰 모델", "한 번 검증", 0, 1, "base"), N("out", "확정 글", "토큰 여러 개", 1, 0, "accent"), N("var", "과거 글", "8개 빈도", 0, 2, "store"), N("time", "속도 비", "1.82 · 0.92", 1, 1, "warn"), N("rule", "출력 분포", "A .7 B .3", 1, 2, "warn")], "big", "out", ["cand", "out"]),
      takeaway: "**큰 모델**의 차례 실행을 줄인다",
      narration: "확정 수, 회차 전체 시간, 평소 한 토큰 시간 세 수로 큰 모델 실행을 줄였는지 본다.",
      mentions: ["큰 모델"],
    },
  ],
};
