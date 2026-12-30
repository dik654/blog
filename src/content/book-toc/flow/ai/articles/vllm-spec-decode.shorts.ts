// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 causal-stop, 장면 5 why-components, 장면 6 names
// 장면 7 request-trace, 장면 8 distribution-proof, 장면 9 state-commit, 장면 10 acceptance-tail, 장면 11 serving-break-even, 장면 12 boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/vllm-spec-decode. 장 흐름(chapter:inside-one-step)의 "읽기·생성" 칸에서 갈라지는 글. 후보 A·B·B·A 하나가 절을 지나며 확정 글이 된다. 숫자는 글의 가정 값이다. */
const ZOOM = { path: ["2권 추론", "서버 한 대", "한 스텝 안", "읽기·생성"], origin: { x: 66, y: 99 } } as const;

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const D = (nodes: ShortNode[], from: string, to: string, highlight: string[]): ShortDiagram => ({ nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight, zoom: ZOOM });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-vllm-spec",
  tag: "2장 곁가지",
  question: "후보를 어디까지 확정할까?",
  scenes: [
    {
      label: "갈라짐",
      title: "후보 네 개가 세 토큰으로 확정된다",
      subtitle: "읽기·생성에서 갈라짐",
      diagram: D([N("cand", "후보 넷", "A·B·B·A", 0, 0, "accent"), N("out", "확정 글", "A·B·A", 1, 1, "base")], "cand", "out", ["cand", "out"]),
      takeaway: "**후보 넷** A·B·B·A 중 셋째가 바뀐다",
      narration: "답을 쓰던 요청 하나에 후보 넷 A·B·B·A가 붙고 모델이 한 번에 검사해 A·B·A를 확정한다. 어디까지 남길지가 질문이다.",
      mentions: ["후보 넷"],
    },
    {
      label: "실행 횟수",
      title: "순차 실행 3회가 검사 1회로 줄 수 있다",
      subtitle: "2절 · 기다림",
      diagram: D([N("cand", "후보 넷", "A·B·B·A", 0, 0, "accent"), N("out", "확정 글", "A·B·A", 1, 1, "base"), N("big", "큰 모델", "한 번에 검사", 0, 1, "base")], "cand", "big", ["big"]),
      takeaway: "**큰 모델**이 여러 위치를 한 번에 본다",
      narration: "후보 넷을 미리 놓으면 모델이 뒤 위치를 앞 실행 없이 계산한다. 후보가 모두 맞으면 3회가 1회로 줄 수 있다.",
      mentions: ["큰 모델", "후보 넷"],
    },
    {
      label: "작은 사례",
      title: "셋째 B만 거부되어 A로 바뀐다",
      subtitle: "3절 · 비교값",
      diagram: D([N("cand", "후보 넷", "A·B·B·A", 0, 0, "accent"), N("out", "확정 글", "셋째 교체", 1, 1, "accent"), N("big", "큰 모델", "한 번에 검사", 0, 1, "base")], "big", "out", ["out"]),
      takeaway: "**확정 글**은 A·B·A가 된다",
      narration: "후보 넷의 비교값 0.6·0.4·0.8·0.2 가운데 셋째 0.8이 경계 0.5를 넘어 거부된다. 거부 비중은 모자란 몫으로 채워 확정 글이 된다.",
      mentions: ["확정 글", "후보 넷"],
    },
    {
      label: "첫 거부",
      title: "넷째는 다른 앞 문장을 가정했다",
      subtitle: "4절 · 뒤를 버림",
      diagram: D([N("cand", "후보 넷", "A·B·B·A", 0, 0, "accent"), N("out", "확정 글", "셋째 교체", 1, 1, "accent"), N("big", "큰 모델", "한 번에 검사", 0, 1, "base"), N("drop", "넷째 A", "버림", 1, 0, "warn")], "out", "drop", ["drop"]),
      takeaway: "**넷째 A**는 버리고 여기서 멈춘다",
      narration: "넷째 A는 A·B·B를 조건으로 채점됐는데 확정 글은 A·B·A다. 그래서 첫 거부 뒤의 넷째 A는 이어 쓰지 않는다.",
      mentions: ["넷째 A", "확정 글"],
    },
    {
      label: "필요한 조건",
      title: "출력 규칙과 기록을 함께 맞춘다",
      subtitle: "5절 · 네 가지 일",
      diagram: D([N("cand", "후보 넷", "A·B·B·A", 0, 0, "accent"), N("out", "확정 글", "셋째 교체", 1, 1, "accent"), N("big", "큰 모델", "한 번에 검사", 0, 1, "base"), N("drop", "넷째 A", "버림", 1, 0, "warn"), N("time", "시간 장부", "준비+검증", 1, 2, "base")], "out", "time", ["time"]),
      takeaway: "**시간 장부**까지 맞아야 이득이다",
      narration: "분포 보존, 첫 거부 뒤 자르기, 글 길이와 기록 길이 구분에 이어 시간 장부까지 맞춰야 정확성과 속도를 함께 얻는다.",
      mentions: ["시간 장부"],
    },
    {
      label: "이름",
      title: "역할에 표준 이름을 붙인다",
      subtitle: "6절 · 네 역할",
      diagram: D([N("cand", "초안 모델", "후보를 냄", 0, 0, "base"), N("out", "확정 글", "셋째 교체", 1, 1, "accent"), N("big", "기준 모델", "통과를 정함", 0, 1, "base"), N("drop", "넷째 A", "버림", 1, 0, "warn"), N("time", "시간 장부", "준비+검증", 1, 2, "base")], "cand", "big", ["cand", "big"]),
      takeaway: "**초안 모델**이 내고 기준 모델이 정한다",
      narration: "후보를 내는 쪽은 초안 모델(draft), 확정하는 쪽은 기준 모델(target)이다. 유지·보충·되돌리기에도 이름이 붙는다.",
      mentions: ["초안 모델", "기준 모델"],
    },
    {
      label: "요청 추적",
      title: "다섯 입력에서 다섯 점수가 나온다",
      subtitle: "7절 · 한 회차",
      diagram: D([N("cand", "초안 모델", "후보를 냄", 0, 0, "base"), N("out", "확정 글", "셋째 교체", 1, 1, "accent"), N("big", "기준 모델", "통과를 정함", 0, 1, "base"), N("drop", "수락 2", "출력 3", 1, 0, "base"), N("time", "시간 장부", "준비+검증", 1, 2, "base"), N("score", "점수 다섯", "index 0..4", 0, 2, "store")], "big", "score", ["score", "drop"]),
      takeaway: "**수락 2**, 확정 출력 3이 된다",
      narration: "마지막 확정 토큰과 후보 네 개를 기준 모델에 넣어 점수 다섯을 얻는다. 셋째에서 거부해 수락 2, 확정 출력 3이다.",
      mentions: ["수락 2", "기준 모델", "점수 다섯"],
    },
    {
      label: "분포",
      title: "두 경로를 더하면 (.7,.3)이 된다",
      subtitle: "8절 · 보존",
      diagram: D([N("cand", "초안 모델", "후보를 냄", 0, 0, "base"), N("out", "확정 글", "셋째 교체", 1, 1, "accent"), N("big", "기준 모델", "통과를 정함", 0, 1, "base"), N("time", "시간 장부", "준비+검증", 1, 2, "base"), N("score", "점수 다섯", "index 0..4", 0, 2, "store"), N("mass", "부족분", "(.3, 0)", 1, 0, "store")], "big", "mass", ["mass"]),
      takeaway: "**부족분**만 채워야 기준 분포다",
      narration: "수락 경로 (.4,.3)에 부족분 (.3,0)을 더하면 기준 모델의 (.7,.3)이 된다. p 전체에서 다시 뽑으면 (.61,.39)로 어긋난다.",
      mentions: ["부족분", "기준 모델"],
    },
    {
      label: "기록",
      title: "글은 7자리, 유효 KV는 6자리다",
      subtitle: "9절 · 되돌리기",
      diagram: D([N("cand", "초안 모델", "후보를 냄", 0, 0, "base"), N("out", "확정 글", "7자리", 1, 1, "base"), N("big", "기준 모델", "통과를 정함", 0, 1, "base"), N("score", "점수 다섯", "index 0..4", 0, 2, "store"), N("mass", "부족분", "(.3, 0)", 1, 0, "store"), N("kv", "유효 KV", "8에서 6", 1, 2, "store")], "out", "kv", ["out", "kv"]),
      takeaway: "**유효 KV**는 8에서 2를 뺀다",
      narration: "KV를 잠정 8자리까지 계산했다가 거부 2를 빼 유효 KV가 6이 된다. 확정 글은 7자리다.",
      mentions: ["유효 KV", "확정 글"],
    },
    {
      label: "평균",
      title: "평균 확정 수는 2.7731개다",
      subtitle: "10절 · 가정 모형",
      diagram: D([N("cand", "초안 모델", "후보를 냄", 0, 0, "base"), N("out", "확정 글", "7자리", 1, 1, "base"), N("big", "기준 모델", "통과를 정함", 0, 1, "base"), N("mass", "부족분", "(.3, 0)", 1, 0, "store"), N("kv", "유효 KV", "8에서 6", 1, 2, "store"), N("avg", "평균 확정", "2.7731", 0, 2, "accent")], "big", "avg", ["avg"]),
      takeaway: "**평균 확정**은 꼬리 합이다",
      narration: "위치마다 수락 확률 .7이 독립이라고 가정하면 K=4의 평균 확정 수는 2.7731이다. 실제 요청의 값은 아니다.",
      mentions: ["평균 확정"],
    },
    {
      label: "손익",
      title: "검증이 30ms면 오히려 느리다",
      subtitle: "11절 · 시간 비",
      diagram: D([N("cand", "초안 모델", "후보를 냄", 0, 0, "base"), N("out", "확정 글", "7자리", 1, 1, "base"), N("big", "기준 모델", "통과를 정함", 0, 1, "base"), N("mass", "부족분", "(.3, 0)", 1, 0, "store"), N("avg", "평균 확정", "2.7731", 0, 2, "accent"), N("time", "시간 장부", "15 대 33ms", 1, 2, "warn")], "avg", "time", ["time"]),
      takeaway: "**시간 장부**가 15ms면 1.85배, 33ms면 0.84다",
      narration: "기준 27.731ms 일을 시간 장부 15ms에 끝내면 약 1.85배지만, 검증 30ms로 33ms가 되면 약 .84배다. 가정값이다.",
      mentions: ["시간 장부"],
    },
    {
      label: "경계",
      title: "방식을 고르기 전에 조건을 고정한다",
      subtitle: "12절 · 남는 일",
      diagram: D([N("cand", "후보 방식", "EAGLE·MTP", 0, 0, "base"), N("out", "확정 글", "7자리", 1, 1, "base"), N("big", "기준 모델", "통과를 정함", 0, 1, "base"), N("mass", "부족분", "(.3, 0)", 1, 0, "store"), N("avg", "평균 확정", "2.7731", 0, 2, "accent"), N("time", "시간 장부", "15 대 33ms", 1, 2, "warn")], "cand", "big", ["cand"]),
      takeaway: "**후보 방식**이 달라도 검증은 남는다",
      narration: "EAGLE, 여러 미래 예측, 동적 깊이처럼 후보 방식은 달라도 기준 모델의 검증과 기록 정리는 남는다.",
      mentions: ["후보 방식", "기준 모델"],
    },
  ],
};
