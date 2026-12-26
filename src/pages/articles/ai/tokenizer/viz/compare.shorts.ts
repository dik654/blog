import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #comparison(실제 traffic 층화 sampling, token/byte p50·p95, 보존·비용 축, compatibility bundle).
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const TRAFFIC: ShortNode = N("traffic", "실제 트래픽", "서비스 요청 글", C[0], R[0], "muted");
const SAMPLE: ShortNode = N("sample", "층화 표본", "한·영·code", C[1], R[0], "accent");
const RULE: ShortNode = N("rule", "같은 규칙", "잘림·특수토큰", C[1], R[1]);
const LEN: ShortNode = N("len", "길이 지표", "p50·p95", C[0], R[1], "accent");
const KEEP: ShortNode = N("keep", "보존 축", "UNK·왕복·위치", C[0], R[2], "store");
const COST: ShortNode = N("cost", "모델 비용", "V×d 임베딩", C[1], R[2], "warn");
const BUNDLE: ShortNode = N("bundle", "호환 묶음", "체크포인트와 한 벌", C[1], R[3], "store");

export const COMPARE_SHORT: ShortExplainerSpec = {
  id: "tokenizer-compare",
  tag: "평가와 배포",
  question: "한국어 tokenizer는 무엇을 재서 고르고 어떻게 내보낼까?",
  scenes: [
    {
      label: "표본",
      title: "실제 트래픽을 층별로 뽑아 같은 규칙으로 인코딩한다",
      subtitle: "알고리즘 이름으로는 이길 쪽이 정해지지 않는다",
      diagram: { nodes: [TRAFFIC, SAMPLE, RULE], edges: [{ from: "traffic", to: "sample" }, { from: "sample", to: "rule" }], pulses: [{ from: "sample", to: "rule", kind: "request" }], highlight: ["sample", "rule"] },
      takeaway: "**층화 표본**을 **같은 규칙**으로 인코딩해 비교한다",
      narration: "실제 트래픽에서 한국어·영어·code·숫자·URL·emoji·오타를 층화 표본으로 뽑는다. 비교할 때는 잘림과 특수토큰 규칙을 후보마다 같게 두는 같은 규칙으로 인코딩한다.",
      mentions: ["실제 트래픽", "층화 표본", "같은 규칙"],
    },
    {
      label: "길이",
      title: "평균이 아니라 p50과 p95로 길이를 본다",
      subtitle: "평균은 소수 언어와 긴 문서의 손실을 가린다",
      diagram: { nodes: [TRAFFIC, SAMPLE, RULE, LEN], edges: [{ from: "traffic", to: "sample" }, { from: "sample", to: "rule" }, { from: "rule", to: "len" }], pulses: [{ from: "rule", to: "len", kind: "payload" }], highlight: ["len"] },
      takeaway: "**길이 지표**는 도메인별 p50·p95로 읽는다",
      narration: "원문 바이트당 토큰 수를 도메인별 p50과 p95로 읽는 것이 길이 지표이다. 전체 평균은 소수 언어와 긴 문서의 손실을 가린다.",
      mentions: ["길이 지표", "p50"],
    },
    {
      label: "보존·비용",
      title: "짧다고 좋은 것은 아니다",
      subtitle: "보존과 모델 비용을 따로 둔다",
      diagram: { nodes: [TRAFFIC, SAMPLE, RULE, LEN, KEEP, COST], edges: [{ from: "rule", to: "len" }, { from: "len", to: "keep" }, { from: "keep", to: "cost" }], highlight: ["keep", "cost"] },
      takeaway: "**보존 축**과 **모델 비용**은 길이와 따로 평가한다",
      narration: "짧은 시퀀스가 의미 단위가 좋다는 뜻은 아니므로 UNK, 왕복 복원, 원문 위치를 보존 축으로 따로 본다. vocabulary가 커지면 V×d 임베딩이 늘어나는 모델 비용도 함께 따진다.",
      mentions: ["보존 축", "모델 비용"],
    },
    {
      label: "배포",
      title: "고른 tokenizer는 체크포인트와 한 벌로 내보낸다",
      subtitle: "골든 코퍼스로 조용한 변경을 잡는다",
      diagram: { nodes: [TRAFFIC, SAMPLE, RULE, LEN, KEEP, COST, BUNDLE], edges: [{ from: "len", to: "keep" }, { from: "keep", to: "cost" }, { from: "cost", to: "bundle" }], pulses: [{ from: "cost", to: "bundle", kind: "payload" }], highlight: ["bundle"] },
      takeaway: "**호환 묶음**에 vocabulary·병합표·체크포인트를 함께 둔다",
      narration: "tokenizer 모델과 병합표, normalizer, special token의 문자열과 번호, 체크포인트 해시를 호환 묶음 하나로 버전 관리한다. 골든 코퍼스의 토큰·번호·위치·복원 결과를 스냅샷으로 남기면 라이브러리 업그레이드가 입력의 뜻을 조용히 바꾸는 일을 잡을 수 있다.",
      mentions: ["호환 묶음"],
    },
  ],
};
