// 장면 1 overview, 장면 2 input-contract, 장면 3 position-information, 장면 4 attention-boundary, 장면 5 transformer-block, 장면 6 output-head, 장면 7 training, 장면 8 scaling-laws, 장면 9 next-reading
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/transformer-architecture(1권 3부 9장 9.2절). 장 층(chapter:attention-transformer)의 "트랜스포머" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(9개, 순서 그대로): 위 주석의 목록과 같다. 마지막 절 next-reading(Summary.tsx)은 audit-article-head의 COMMON_END에 없는
 * 본문 절이라(forward pass 조립과 다음 읽기를 담은 실제 절) 장면에서 빼지 않고 9번째 장면으로 둔다.
 * 무대 틀: 주인공 "숫자 묶음"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 토큰 셋 [BOS, 나는, 밥을]이다.
 * 첫 장면은 장 층의 해당 장면 상태(토큰 셋, "트랜스포머" 칸이 켜짐)와 같다.
 * 숫자는 모두 글에 있는 값이다: 어휘 128,000개, 토큰 셋, 점수 1.0·2.0·−∞와 확률 0.269·0.731·0, d_model=4096·head 32개·head dimension 128,
 * FFN d_model=4·d_ff=8의 파라미터 76개, layer 32개와 약 70억 개, 학습률 warmup 4000 step, label smoothing·dropout 0.1, Chinchilla 70B와 1.4T token(parameter당 약 20 token).
 * 질문 하나: 순차 상태 없이 모든 위치가 필요한 정보를 읽고 feature를 바꿀 수 있을까?
 */
const ZOOM = { path: ["1권 이론", "어텐션에서 트랜스포머까지", "트랜스포머"], origin: { x: 222, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 숫자 묶음(req)에서 시작해 s1→s2→s3으로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "숫자 묶음", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "payload" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-transformer-arch",
  tag: "트랜스포머 아키텍처",
  question: "순차 상태 없이도 모든 위치가 필요한 정보를 읽고 자기 값을 바꿀 수 있을까?",
  scenes: [
    scene(
      "개요",
      "앞 상태를 기다리지 않고 모든 위치를 행렬로 놓는다",
      "1절 · 순차 계산에서 행렬 계산으로",
      "[BOS, 나는, 밥을]",
      [["순차 계산", "앞 상태를 기다림", "muted"], ["행렬 계산", "전 위치 병렬"]],
      "**행렬 계산**은 위치 사이의 대기를 없앤다",
      "순차 계산은 앞 time step의 상태가 준비되어야 다음 token을 처리한다. 트랜스포머는 학습할 때 숫자 묶음 [BOS, 나는, 밥을]의 모든 위치를 행렬로 놓고 attention으로 필요한 위치를 직접 모은다. 다만 점수표가 n×n이라 긴 context는 비용이 커진다.",
      ["숫자 묶음", "순차 계산", "행렬 계산"],
    ),
    scene(
      "입력",
      "토큰 번호와 위치 신호가 첫 입력 표를 만들고 마스크 둘이 따라붙는다",
      "2절 · 입력 계약",
      "토큰 번호 셋",
      [["입력 표", "번호마다 한 행"], ["마스크 둘", "읽기와 채점"]],
      "**입력 표**와 **마스크 둘**은 서로 다른 tensor이다",
      "모델이 직접 받는 것은 문자열이 아니라 tokenizer가 만든 정수 번호이다. 번호마다 embedding 행을 조회해 입력 표를 만들고, 읽을 위치를 정하는 attention mask와 채점할 target을 정하는 loss mask를 따로 둔다. 하나를 가렸다고 다른 하나가 자동으로 가려지지 않는다.",
      ["입력 표", "마스크 둘"],
    ),
    scene(
      "위치",
      "위치 신호가 없으면 순서를 구분하지 못한다",
      "3절 · 좌표를 어디에 더하나",
      "입력 표",
      [["입력 표", "번호마다 한 행", "base"], ["위치 신호", "순서 좌표"], ["개입 자리", "입력·Q·K·점수"]],
      "**위치 신호**는 입력·Q·K·점수 중 한 곳에 들어간다",
      "위치 정보가 없는 self-attention은 입력을 순열하면 출력 순서만 따라 바뀌어 '개가 사람을 문다'와 '사람이 개를 문다'를 구분하지 못한다. 절대 위치는 입력 표에 좌표를 더하고, RoPE는 Q·K를 회전시키고, ALiBi 계열은 점수에 거리 bias를 더한다.",
      ["위치 신호", "개입 자리"],
    ),
    scene(
      "읽기",
      "마스크가 미래 key를 가려 확률을 정확히 0으로 만든다",
      "4절 · 읽기 범위와 n×n 점수표",
      "위치가 담긴 입력",
      [["읽기 범위", "미래 key 가림"], ["n×n 점수표", "쌍마다 한 칸"]],
      "**읽기 범위**는 softmax 전에 정한다",
      "두 번째 위치의 점수 1.0, 2.0, 3.0에서 세 번째는 미래 key라 −∞를 더하면 softmax 뒤 확률이 [0.269, 0.731, 0]이 된다. d_model=4096을 head 32개로 나눈 head dimension은 128이고, 점수표는 query와 key의 모든 쌍을 담은 n×n이다.",
      ["읽기 범위", "n×n"],
    ),
    scene(
      "블록",
      "attention이 토큰 사이를, FFN이 토큰 안을 섞고 잔차가 쌓는다",
      "5절 · 블록 하나의 계산",
      "섞인 값",
      [["토큰 섞기", "어텐션 한 번"], ["특징 섞기", "4 → 8 → 4"], ["잔차 더하기", "x에 update"]],
      "**토큰 섞기**와 **특징 섞기**를 **잔차 더하기**가 이어 쌓는다",
      "attention은 token 축을 섞고, FFN은 각 위치의 feature 축을 d_model=4, d_ff=8이면 4에서 8로 넓혔다 4로 되돌려 섞는다. 둘의 update는 y=x+F(x)로 입력에 더해지고, 이 블록을 layer 32개 쌓으면 약 70억 개 parameter 규모가 된다.",
      ["토큰 섞기", "특징 섞기", "잔차 더하기"],
    ),
    scene(
      "출력",
      "마지막 상태가 어휘 128,000개의 점수가 된다",
      "6절 · hidden state에서 다음 token으로",
      "블록을 쌓은 값",
      [["마지막 상태", "d_model 벡터"], ["어휘 점수", "128,000개"], ["채점·선택", "학습과 추론"]],
      "**어휘 점수**에서 학습과 추론이 갈라진다",
      "LM head가 위치마다 hidden state를 어휘 크기의 logits로 투영하면 어휘 점수 128,000개가 나온다. 학습은 한 칸 이동한 정답 token의 확률을 높이고 loss mask로 채점할 자리를 고르고, 추론은 temperature·top-k·top-p 같은 decoding policy가 점수를 token으로 바꾼다.",
      ["어휘 점수", "채점·선택"],
    ),
    scene(
      "학습",
      "같은 구조도 학습 레시피가 다르면 결과가 다르다",
      "7절 · 구조 밖의 재현 조건",
      "어휘 점수",
      [["워밍업", "선형 증가"], ["감쇠", "서서히 낮춤"], ["재현 기록", "정밀도·병렬"]],
      "**워밍업**과 **감쇠**는 같은 곡선의 두 구간이다",
      "layer 수와 hidden size가 같아도 initialization·optimizer·학습률 schedule이 다르면 안정성과 최종 loss가 달라진다. 원 논문의 학습률은 4000 step 동안 선형으로 올랐다가 step의 제곱근에 반비례해 내려가고, 정밀도와 병렬 분할도 재현 기록에 남긴다.",
      ["워밍업", "감쇠", "재현 기록"],
    ),
    scene(
      "규모",
      "손실은 크기와 token 수에 관측 범위 안에서 매끄럽게 줄어든다",
      "8절 · 예산을 나누는 경험 모델",
      "학습한 모델",
      [["손실 곡선", "N·D로 감소"], ["예산 배분", "70B와 1.4T"], ["적용 범위", "밖은 재추정"]],
      "**손실 곡선**은 **적용 범위** 안에서만 읽는다",
      "validation loss는 parameter 수 N과 training token 수 D에 대해 L≈L∞+aN^−α+bD^−β처럼 줄어든다. Chinchilla는 70B model을 1.4T token으로 학습해 parameter당 약 20 token을 배분했지만, architecture·data가 바뀌면 coefficient를 다시 추정한다.",
      ["손실 곡선", "예산 배분", "적용 범위"],
    ),
    scene(
      "정리",
      "임베딩에서 점수까지 한 번 이어 보고 다음 글로 간다",
      "9절 · forward 순서와 다음 읽기",
      "[BOS, 나는, 밥을]",
      [["forward 순서", "입력→블록→점수"], ["세 질문", "섞기·보존·배분"], ["다음 글", "BERT·RoPE"]],
      "**forward 순서**를 한 줄로 잇고 **세 질문**으로 비교한다",
      "decoder-only forward는 embedding에 위치를 더하고, layer마다 attention과 FFN을 잔차로 쌓고, 마지막 Norm 뒤 logits를 낸다. 새 모델은 무엇을 섞는가, 어떤 경로를 보존하는가, 계산량을 어디에 배분하는가의 세 질문으로 비교하고 BERT와 RoPE 확장 글로 이어 간다.",
      ["forward 순서", "세 질문", "다음 글"],
    ),
  ],
};
