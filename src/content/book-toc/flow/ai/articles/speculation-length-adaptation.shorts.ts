// 장면 1 overview, 장면 2 fixed-k-ledger, 장면 3 signal, 장면 4 per-request, 장면 5 batch-cap,
// 장면 6 other-controls, 장면 7 limits, 장면 8 verified-scope
import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortPulseKind } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/speculation-length-adaptation(2권 1부 2장의 곁가지). 장 흐름(chapter:inside-one-step)의
 * "읽기·생성" 칸(C0·R1)에서 갈라지는 글이라 그 칸 가운데에서 확대해 들어온다.
 * 요청 하나(분홍 원)는 C0·R0. 숫자는 모두 글에 있는 설명용 가정 값과 저자 평가 값이다.
 */
const ZOOM = { path: ["2권 추론", "서버 한 대", "한 스텝 안", "읽기·생성"], origin: { x: 66, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

const REQ = (role: string) => N("req", "요청 하나", role, C[0], R[0], "accent");
const DRAFT = (role: string) => N("draft", "초안 모델", role, C[0], R[1]);
const TARGET = (role: string) => N("target", "대상 모델", role, C[1], R[1]);
const CHAT = (role: string) => N("chat", "잡담 요청", role, C[1], R[0], "warn");
const SIGNAL = (role: string) => N("signal", "분포 차이", role, C[1], R[2], "store");
const TUNER = (role: string) => N("tuner", "길이 조절기", role, C[0], R[2], "accent");
const EXTRA = (id: string, label: string, role: string, tone: ShortNode["tone"] = "base") => N(id, label, role, C[0], R[3], tone);
const SIDE = (id: string, label: string, role: string, tone: ShortNode["tone"] = "base") => N(id, label, role, C[1], R[3], tone);

function diagram(nodes: ShortNode[], from: string, to: string, highlight: string[], kind: ShortPulseKind = "payload"): ShortDiagram {
  return { nodes, edges: [{ from, to }], pulses: [{ from, to, kind }], highlight, zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-spec-length",
  tag: "2장 곁가지",
  question: "추측 길이는 누가 정할까?",
  scenes: [
    {
      label: "갈라짐",
      title: "두 요청에 같은 후보 4개를 쓴다",
      subtitle: "읽기·생성에서 갈라짐",
      diagram: diagram([REQ("코드 고치기"), DRAFT("후보 K=4")], "req", "draft", ["req", "draft"], "request"),
      takeaway: "**요청 하나**의 다음 토큰을 **초안 모델**이 미리 쓴다",
      narration: "답을 한 토큰씩 쓰던 자리에서, 요청 하나를 두고 초안 모델이 후보 K=4개를 미리 쓴다. 이 K를 누가 정하는지가 질문이다.",
      mentions: ["요청 하나", "초안 모델", "K=4"],
    },
    {
      label: "고정 K",
      title: "같은 K=4가 2.56배와 1.21배로 갈린다",
      subtitle: "2절 · 수락 확률의 차이",
      diagram: diagram([REQ("코드 2.56배"), CHAT("1.21배"), DRAFT("후보 K=4"), TARGET("한 번에 검증")], "draft", "target", ["target", "chat"]),
      takeaway: "**잡담 요청**은 K=4로 2.56배가 아니라 1.21배다",
      narration: "대상 모델이 후보를 한 번에 검증한다. 코드를 고치는 요청 하나는 2.56배, 잡담 요청은 1.21배다. 수락 확률 0.9와 0.5를 넣은 가정 계산이다.",
      mentions: ["대상 모델", "요청 하나", "잡담 요청", "2.56배", "1.21배"],
    },
    {
      label: "신호",
      title: "검증 뒤에 남는 분포 차이를 모은다",
      subtitle: "3절 · 늦지만 싼 신호",
      diagram: diagram([REQ("코드 2.56배"), CHAT("1.21배"), DRAFT("후보 K=4"), TARGET("한 번에 검증"), SIGNAL("KL 발산")], "target", "signal", ["signal"]),
      takeaway: "검증 때 계산한 확률로 **분포 차이**를 얻는다",
      narration: "대상 모델이 검증하며 이미 계산한 확률을 초안 모델의 확률과 비교해 분포 차이를 KL 발산 한 값으로 줄인다. 추가 계산이 거의 없다.",
      mentions: ["대상 모델", "초안 모델", "분포 차이", "KL 발산"],
    },
    {
      label: "요청별",
      title: "출렁임만큼 K를 깎아 6.7·4.5·2가 된다",
      subtitle: "4절 · 요청마다 따로",
      diagram: diagram([REQ("K 약 6.7"), CHAT("K=2"), DRAFT("후보를 씀"), TARGET("한 번에 검증"), SIGNAL("KL 발산"), TUNER("중간 4.5")], "signal", "tuner", ["tuner"]),
      takeaway: "**길이 조절기**가 흔들리는 요청의 K를 2로 내린다",
      narration: "길이 조절기는 분포 차이의 최근 출렁임을 읽어 K를 정한다. 잔잔한 요청 하나는 K 약 6.7, 중간 4.5, 급변한 잡담 요청은 K=2다. 모두 가정값이다.",
      mentions: ["길이 조절기", "분포 차이", "요청 하나", "잡담 요청", "K 약 6.7", "K=2", "4.5"],
    },
    {
      label: "상한",
      title: "예측값 넷의 평균 3.8을 올림해 상한 4로 묶는다",
      subtitle: "5절 · 배치의 지각생",
      diagram: diagram([REQ("4로 잘림"), CHAT("K=2"), DRAFT("후보를 씀"), TARGET("한 번에 검증"), TUNER("중간 4.5"), EXTRA("cap", "배치 상한", "4", "store")], "tuner", "cap", ["cap"]),
      takeaway: "**배치 상한** 4는 회차를 줄이고 확정 수도 깎는다",
      narration: "예측값 6.7·4.5·2·2의 평균은 3.8이다. 이 예에서는 올림한 4를 배치 상한으로 둔다. 요청 하나는 7개에서, 다른 하나는 5개에서 4개로 줄어든다. 모형의 처리량은 6.78 대 6.85다.",
      mentions: ["배치 상한", "요청 하나"],
    },
    {
      label: "다른 신호",
      title: "배치 크기를 읽는 표는 다른 문제를 겨눈다",
      subtitle: "6절 · 신호의 갈래",
      diagram: diagram([REQ("K 약 6.7"), DRAFT("후보를 씀"), TARGET("한 번에 검증"), TUNER("분포 차이 읽음"), EXTRA("cap", "배치 상한", "4", "muted"), SIDE("table", "배치 크기 표", "부하면 줄임", "store")], "table", "cap", ["table"]),
      takeaway: "**배치 크기 표**는 부하를, 분포 차이는 요청을 읽는다",
      narration: "vLLM의 동적 깊이는 이번에 배정한 요청 수로 배치 크기 표를 조회한다. 분포 차이를 읽는 길이 조절기를 대신하지 못하고 함께 쓸 수 있다.",
      mentions: ["배치 크기 표", "분포 차이", "길이 조절기"],
    },
    {
      label: "한계",
      title: "최적 고정값 13.44초에 13.97초로 따라붙는다",
      subtitle: "7절 · 저자 평가",
      diagram: diagram([REQ("평균 13.97초"), TUNER("한 걸음 늦음"), TARGET("최적 13.44초"), DRAFT("없으면 38.41초")], "tuner", "target", ["target", "tuner"]),
      takeaway: "**길이 조절기**는 최적 고정값보다 약 3.9% 느리다",
      narration: "저자 평가의 평균 완료 시간은 추측 없음 38.41초, 최적 고정 13.44초, 이 방법 13.97초다. 길이 조절기의 신호는 검증 뒤에 나와 한 걸음 늦다.",
      mentions: ["길이 조절기", "38.41초", "13.44초", "13.97초"],
    },
    {
      label: "확인 범위",
      title: "식과 수치는 논문, 손계산은 가정이다",
      subtitle: "8절 · 확인한 것",
      diagram: diagram([REQ("재현 안 함"), TUNER("논문에서 읽음"), EXTRA("gap", "확인 못함", "정수화 규칙", "warn")], "tuner", "gap", ["gap"], "request"),
      takeaway: "정수화 규칙과 배치 묶기는 **확인 못함**이다",
      narration: "길이 조절기의 식은 논문 HTML 판에서 읽었다. 정수로 바꾸는 규칙과 배치를 묶는 방식은 확인 못함이며, 요청 하나를 서버에서 재현하지도 않았다.",
      mentions: ["길이 조절기", "확인 못함", "요청 하나"],
    },
  ],
};
