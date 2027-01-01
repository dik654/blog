import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #comparison(실제 traffic 층화 sampling, token/byte p50·p95, 보존·비용 축, compatibility bundle).
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const TRAFFIC: ShortNode = N("traffic", "실제 트래픽", "서비스 요청 글", C[0], R[0], "muted");
const SAMPLE: ShortNode = N("sample", "층화 표본", "한·영·코드·URL", C[1], R[0], "accent");
const RULE: ShortNode = N("rule", "같은 규칙", "잘림·특수 토큰", C[1], R[1]);
const LEN: ShortNode = N("len", "바이트당 토큰 수", "p50·p95", C[0], R[1], "accent");
const KEEP: ShortNode = N("keep", "보존 축", "UNK·왕복·위치", C[0], R[2], "store");
const COST: ShortNode = N("cost", "모델 비용", "V×d 임베딩", C[1], R[2], "warn");
const BUNDLE: ShortNode = N("bundle", "호환 묶음", "체크포인트와 한 벌", C[1], R[3], "store");

export const COMPARE_SHORT: ShortExplainerSpec = {
  id: "tokenizer-compare",
  tag: "평가와 배포",
  question: "한국어 토크나이저를 어떻게 고르고 배포할까?",
  scenes: [
    {
      label: "표본",
      title: "모든 토크나이저에 같은 원문을 넣는다",
      subtitle: "특수 토큰을 넣는 조건과 긴 글을 자르는 기준도 맞춘다",
      diagram: { nodes: [TRAFFIC, SAMPLE, RULE], edges: [{ from: "traffic", to: "sample" }, { from: "sample", to: "rule" }], pulses: [{ from: "sample", to: "rule", kind: "request" }], highlight: ["sample", "rule"] },
      takeaway: "모든 후보에 같은 **층화 표본**과 **같은 규칙**을 쓴다",
      narration: "실제 트래픽에서 한국어와 영어, 코드처럼 종류가 다른 글을 각각 뽑는다. 숫자나 URL, 이모지, 오타가 든 글도 표본에 넣는다. 이렇게 만든 층화 표본을 모든 후보에 넣고, 정규화와 특수 토큰 추가, 긴 글 자르기에 같은 규칙을 적용한다.",
      mentions: ["실제 트래픽", "층화 표본", "같은 규칙"],
    },
    {
      label: "길이",
      title: "글마다 토큰 수를 원문 바이트 수로 나눈다",
      subtitle: "‘안’ 3바이트에 두 토큰이면 2/3, 한 토큰이면 1/3",
      diagram: { nodes: [TRAFFIC, SAMPLE, RULE, LEN], edges: [{ from: "traffic", to: "sample" }, { from: "sample", to: "rule" }, { from: "rule", to: "len" }], pulses: [{ from: "rule", to: "len", kind: "payload" }], highlight: ["len"] },
      takeaway: "글의 종류별로 **바이트당 토큰 수**의 **p50**과 **p95**를 비교한다",
      narration: "앞에서 본 ‘안’에 특수 토큰을 붙이지 않고 글을 자르지 않는다. 첫 병합 규칙만 쓰면 바이트당 토큰 수는 2/3이고 두 규칙을 모두 쓰면 1/3이다. 글의 종류별로 이 비율을 작은 순서로 늘어놓으면 중앙값이 p50이고, 95% 지점의 값이 p95다.",
      mentions: ["바이트당 토큰 수", "p50", "p95"],
    },
    {
      label: "보존·비용",
      title: "짧다고 좋은 것은 아니다",
      subtitle: "보존과 모델 비용을 따로 둔다",
      diagram: { nodes: [TRAFFIC, SAMPLE, RULE, LEN, KEEP, COST], edges: [{ from: "traffic", to: "sample" }, { from: "sample", to: "rule" }, { from: "rule", to: "len" }, { from: "len", to: "keep" }, { from: "keep", to: "cost" }], highlight: ["keep", "cost"] },
      takeaway: "**보존 축**과 **모델 비용**은 길이와 따로 평가한다",
      narration: "짧은 시퀀스가 의미 단위가 좋다는 뜻은 아니므로 UNK, 왕복 복원, 원문 위치를 보존 축으로 따로 본다. vocabulary가 커지면 V×d 임베딩이 늘어나는 모델 비용도 함께 따진다.",
      mentions: ["보존 축", "모델 비용"],
    },
    {
      label: "배포",
      title: "고른 tokenizer는 체크포인트와 한 벌로 내보낸다",
      subtitle: "골든 코퍼스로 조용한 변경을 잡는다",
      diagram: { nodes: [TRAFFIC, SAMPLE, RULE, LEN, KEEP, COST, BUNDLE], edges: [{ from: "traffic", to: "sample" }, { from: "sample", to: "rule" }, { from: "rule", to: "len" }, { from: "len", to: "keep" }, { from: "keep", to: "cost" }, { from: "cost", to: "bundle" }], pulses: [{ from: "cost", to: "bundle", kind: "payload" }], highlight: ["bundle"] },
      takeaway: "**호환 묶음**에 vocabulary·병합표·체크포인트를 함께 둔다",
      narration: "tokenizer 모델과 병합표, normalizer, special token의 문자열과 번호, 체크포인트 해시를 호환 묶음 하나로 버전 관리한다. 골든 코퍼스의 토큰·번호·위치·복원 결과를 스냅샷으로 남기면 라이브러리 업그레이드가 입력의 뜻을 조용히 바꾸는 일을 잡을 수 있다.",
      mentions: ["호환 묶음"],
    },
  ],
};
