import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(고정 K) → fixed-k-ledger(쉬운 요청과 어려운 요청) → signal(분포 차이) → per-request(요청별 K) → batch-cap(배치 상한).
 * 숫자는 ../../speculation-length-adaptation.tsx 머리 주석의 공유 숫자(모두 설명용 가정): 요청별 K 약 6.7·4.5·2·2, 평균 약 3.8.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  ...(tone ? { tone } : {}),
});

const DRAFT = (role: string, tone?: ShortTone) => N("draft", "초안 모델", role, 0, 0, tone);
const TARGET = (role: string, tone?: ShortTone) => N("target", "대상 모델", role, 0, 1, tone);
const EASY = (role: string, tone?: ShortTone) => N("easy", "쉬운 요청", role, 0, 2, tone);
const HARD = (role: string, tone?: ShortTone) => N("hard", "어려운 요청", role, 1, 1, tone);
const TUNER = (role: string, tone?: ShortTone) => N("tuner", "길이 조절기", role, 1, 2, tone);
const CAP = (role: string, tone?: ShortTone) => N("cap", "배치 상한", role, 0, 3, tone);

export const SPEC_LENGTH_SHORT: ShortExplainerSpec = {
  id: "speculation-length-adaptation",
  tag: "추측 길이 조절",
  question: "요청마다 알맞은 추측 길이가 다르면 누가 길이를 정할까?",
  scenes: [
    {
      label: "고정",
      title: "모든 요청에 같은 길이로 추측합니다",
      subtitle: "설정 한 줄로 정한 K=4",
      diagram: {
        nodes: [DRAFT("후보를 K개 씀"), TARGET("한 번에 검증"), EASY("코드 고치기"), HARD("가벼운 잡담")],
        edges: [
          { from: "draft", to: "target", label: "K=4 후보" },
        ],
        pulses: [{ from: "draft", to: "target", kind: "payload" }],
        highlight: ["draft", "target"],
      },
      takeaway: "요청이 달라도 **K=4** 후보 하나로 추측합니다",
      narration: "초안 모델이 후보를 K=4개 쓰고 대상 모델이 한 번에 검증합니다. 쉬운 요청이든 어려운 요청이든 같은 길이를 씁니다.",
      mentions: ["초안 모델", "대상 모델", "쉬운 요청", "어려운 요청", "K=4"],
    },
    {
      label: "쉬운",
      title: "쉬운 요청은 후보가 거의 다 맞습니다",
      subtitle: "더 길게 추측해도 이득입니다",
      diagram: {
        nodes: [DRAFT("후보를 K개 씀"), TARGET("한 번에 검증"), EASY("4개 모두 수락", "accent"), HARD("가벼운 잡담", "muted")],
        edges: [
          { from: "draft", to: "target", label: "K=4 후보" },
          { from: "target", to: "easy", label: "전부 수락" },
        ],
        pulses: [{ from: "target", to: "easy", kind: "payload" }],
        highlight: ["easy"],
      },
      takeaway: "**쉬운 요청**은 K=4가 짧아 이득을 덜 얻습니다",
      narration: "코드를 고치는 쉬운 요청은 후보 네 개를 모두 수락합니다. 더 길게 추측할 수 있었는데 K=4에서 멈춘 셈입니다.",
      mentions: ["쉬운 요청", "K=4"],
    },
    {
      label: "어려운",
      title: "어려운 요청은 둘째 후보에서 거부됩니다",
      subtitle: "뒤의 후보 둘은 버려집니다",
      diagram: {
        nodes: [DRAFT("후보를 K개 씀"), TARGET("한 번에 검증"), EASY("4개 모두 수락", "muted"), HARD("둘째에서 거부", "warn")],
        edges: [
          { from: "draft", to: "target", label: "K=4 후보" },
          { from: "target", to: "hard", label: "거부" },
        ],
        pulses: [{ from: "target", to: "hard", kind: "payload" }],
        highlight: ["hard"],
      },
      takeaway: "**어려운 요청**은 K=4 중 둘이 헛수고입니다",
      narration: "가벼운 잡담인 어려운 요청은 둘째 후보에서 거부됩니다. 거부 뒤의 셋째와 넷째 후보를 쓴 시간이 버려집니다.",
      mentions: ["어려운 요청", "K=4", "거부"],
    },
    {
      label: "신호",
      title: "검증이 끝난 뒤의 분포 차이를 모읍니다",
      subtitle: "초안과 대상의 확률 분포가 얼마나 다른가",
      diagram: {
        nodes: [DRAFT("후보를 K개 씀"), TARGET("한 번에 검증"), EASY("4개 모두 수락", "muted"), HARD("둘째에서 거부", "muted"), TUNER("분포 차이를 받음", "accent")],
        edges: [
          { from: "draft", to: "target", label: "K=4 후보" },
          { from: "target", to: "tuner" },
        ],
        pulses: [{ from: "target", to: "tuner", kind: "payload" }],
        highlight: ["tuner"],
      },
      takeaway: "**길이 조절기**가 분포 차이의 출렁임을 읽습니다",
      narration: "검증이 끝나면 대상 모델의 분포와 초안 모델의 분포 차이가 길이 조절기에 쌓입니다. 값 자체보다 최근에 얼마나 출렁였는지를 봅니다.",
      mentions: ["길이 조절기", "분포 차이"],
    },
    {
      label: "요청별",
      title: "요청마다 길이를 따로 정합니다",
      subtitle: "잔잔하면 길게, 출렁이면 짧게",
      diagram: {
        nodes: [DRAFT("후보를 K개 씀"), TARGET("한 번에 검증", "muted"), EASY("K 약 6.7", "accent"), HARD("K=2", "warn"), TUNER("출렁임을 계산")],
        edges: [
          { from: "tuner", to: "easy" },
          { from: "tuner", to: "hard" },
        ],
        pulses: [
          { from: "tuner", to: "easy", kind: "request" },
          { from: "tuner", to: "hard", kind: "request", delay: 0.6 },
        ],
        highlight: ["easy", "hard"],
      },
      takeaway: "쉬운 요청은 K 약 6.7, **어려운 요청**은 K=2입니다",
      narration: "길이 조절기가 잔잔한 쉬운 요청에는 K 약 6.7을 주고, 출렁이는 어려운 요청은 최소인 K=2로 줄입니다.",
      mentions: ["쉬운 요청", "어려운 요청", "길이 조절기", "K 약 6.7", "K=2"],
    },
    {
      label: "상한",
      title: "배치 상한이 지각생을 막습니다",
      subtitle: "요청별 길이의 평균을 공통 상한으로",
      diagram: {
        nodes: [DRAFT("후보를 K개 씀"), TARGET("한 번에 검증", "muted"), EASY("K 약 6.7"), HARD("K=2"), TUNER("출렁임을 계산", "muted"), CAP("평균 약 3.8", "accent")],
        edges: [
          { from: "tuner", to: "cap" },
        ],
        pulses: [{ from: "tuner", to: "cap", kind: "payload" }],
        highlight: ["cap"],
      },
      takeaway: "**배치 상한**이 긴 추측 하나가 모두를 붙잡지 못하게 합니다",
      narration: "요청별 길이의 평균 약 3.8을 배치 상한으로 두면 길게 추측하는 요청 하나 때문에 초안 모델의 후보 쓰기가 길어지지 않습니다.",
      mentions: ["배치 상한", "초안 모델"],
    },
  ],
};
