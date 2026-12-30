// 장면 1 overview, 장면 2 input-contract, 장면 3 position-information, 장면 4 attention-boundary, 장면 5 transformer-block, 장면 6 output-head, 장면 7 training, 장면 8 scaling-laws, 장면 9 next-reading
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/transformer-architecture(1권 3부 9장 9.2절). 장 층(chapter:attention-transformer)의 "트랜스포머" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(9개, 순서 그대로): 위 주석의 목록과 같다. 마지막 절 next-reading(Summary.tsx)은 audit-article-head의 COMMON_END에 없는
 * 본문 절이라(forward pass 조립과 다음 읽기를 담은 실제 절) 장면에서 빼지 않고 9번째 장면으로 둔다.
 * 무대 틀: 주인공 "토큰 줄"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 토큰 셋 [BOS, 나는, 밥을]이다.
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

/** 토큰 줄(req)에서 시작해 s1→s2→s3으로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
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
  const nodes: ShortNode[] = [{ id: "req", label: "토큰 줄", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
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
      "학습할 토큰 셋을 한꺼번에 놓고 위치마다 읽을 범위를 정한다",
      "1절 · 순차 계산에서 행렬 계산으로",
      "[BOS, 나는, 밥을]",
      [["순차 계산", "앞 상태를 기다림", "muted"], ["행렬 계산", "전 위치 병렬"]],
      "**행렬 계산**으로 세 위치를 함께 처리해도 미래 토큰은 읽지 않는다",
      "순차 계산에서는 앞 위치의 상태가 준비되어야 다음 위치를 처리할 수 있다. 트랜스포머는 학습할 때 토큰 줄 [BOS, 나는, 밥을]을 행렬로 놓고 세 위치를 함께 계산한다. 두 번째 위치는 BOS와 ‘나는’만 읽고 세 번째 위치는 ‘밥을’까지 읽는다. 이런 행렬 계산도 점수표는 n×n이어서 긴 문맥에서는 계산량이 커진다.",
      ["토큰 줄", "순차 계산", "행렬 계산"],
    ),
    scene(
      "입력",
      "번호로 입력을 찾고 마스크로 읽을 곳과 채점할 곳을 정한다",
      "2절 · 절대 위치를 더하는 예",
      "토큰 번호 셋",
      [["입력 표", "번호마다 한 행"], ["마스크 둘", "읽기와 채점"]],
      "**마스크 둘**은 역할이 다르다. 읽을 위치를 가려도 그곳의 정답이 자동으로 채점에서 빠지지는 않는다",
      "세 토큰의 번호로 임베딩 표에서 한 행씩 꺼낸다. 이번에는 각 행에 위치 정보를 더해 입력 표를 만든다. 읽을 위치를 정하는 마스크와 정답을 채점할 위치를 정하는 마스크 둘을 따로 둔다.",
      ["입력 표", "마스크 둘"],
    ),
    scene(
      "위치",
      "순서 정보는 계산의 어느 단계에 넣을까?",
      "3절 · 입력에 더하거나, 질의와 키를 돌리거나, 점수를 조절한다",
      "입력 표",
      [["입력 표", "번호마다 한 행", "base"], ["위치 신호", "순서 좌표"], ["넣는 곳", "입력, Q와 K, 점수"]],
      "**위치 신호**를 넣는 곳은 방식마다 다르다. RoPE에서는 질의와 키를 함께 돌린다",
      "모든 위치를 읽고 위치 신호가 없는 셀프 어텐션에서 같은 토큰들의 순서만 바꾸면 출력 순서도 그에 맞춰 바뀐다. 순서를 따로 알려 줄 방법은 여럿이다. 절대 위치는 입력 표에 더한다. RoPE는 질의와 키를 회전시키고, ALiBi는 거리에 따라 점수에 편향을 더한다.",
      ["위치 신호", "개입 자리"],
    ),
    scene(
      "읽기",
      "두 번째 위치는 자기 자신까지 읽고 세 번째 위치만 가린다",
      "4절 · 이번 예는 세 토큰 [개가, 사람을, 문다]다",
      "개가, 사람을, 문다",
      [["n×n 점수표", "둘째 행 1, 2, 3"], ["읽기 범위", "1, 2, −∞"], ["비중", "0.269, 0.731, 0"]],
      "**읽기 범위** 안의 두 위치에 약 0.269와 0.731이 배정되고 세 번째 위치는 0이다",
      "n×n 점수표의 둘째 행을 읽어 보자. ‘사람을’과 세 위치를 비교한 점수가 1, 2, 3이다. 읽기 범위를 현재까지로 정하면 ‘문다’는 미래이므로 점수표가 [1, 2, −∞]로 바뀐다. 소프트맥스를 적용한 비중은 약 [0.269, 0.731, 0]이다. 폭 4096을 헤드 32개로 고르게 나누는 예에서는 헤드 하나의 폭이 128이다.",
      ["읽기 범위", "n×n"],
    ),
    scene(
      "블록",
      "토큰끼리 값을 섞은 뒤 각 토큰의 특징을 바꾼다",
      "5절 · 폭 4인 작은 예와 폭 4096인 모델의 크기를 따로 계산한다",
      "섞인 값",
      [["토큰 섞기", "어텐션 한 번"], ["특징 섞기", "4 → 8 → 4"], ["잔차 더하기", "입력에 결과를 더함"]],
      "작은 예의 **특징 섞기**에는 편향까지 76개가 필요하다. 약 70억 개는 폭 4096인 모델의 합계다",
      "어텐션은 토큰 섞기를 맡고, 각 위치의 특징 섞기는 앞먹임 신경망이 맡는다. 잔차 더하기는 각 계산의 결과를 그 입력에 더한다. 폭이 4에서 8로 늘었다가 4로 돌아오는 앞먹임 신경망은 편향까지 4×8+8+8×4+4=76개를 쓴다. 별도 예에서는 폭 4096인 층 32개와 어휘 128,000개의 임베딩 표를 합쳐 매개변수가 약 70억 개다.",
      ["토큰 섞기", "특징 섞기", "잔차 더하기"],
    ),
    scene(
      "출력",
      "각 위치의 마지막 상태에서 어휘별 점수를 하나씩 구한다",
      "6절 · 채점 예에서는 입력을 [BOS, 나는, 간다]로 바꾼다",
      "블록을 쌓은 값",
      [["마지막 상태", "d_model 벡터"], ["어휘 점수", "한 행에 128,000개"], ["채점·선택", "학습과 추론"]],
      "위치마다 **어휘 점수**가 128,000개씩 나온다. 학습할 때는 정답을 채점하고 생성할 때는 다음 토큰을 고른다",
      "각 위치의 마지막 상태를 어휘 점수 128,000개로 바꾼다. 채점 예의 입력은 [BOS, 나는, 간다]이고 한 칸 옮긴 정답은 [나는, 간다, EOS]다. 학습에서는 마스크로 채점할 곳을 정한다. 생성할 때는 마지막 위치의 점수와 선택 규칙으로 다음 토큰을 고른다.",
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
      "9절 · 첫 예의 [BOS, 나는, 밥을]로 돌아간다",
      "[BOS, 나는, 밥을]",
      [["계산 순서", "입력→블록→점수"], ["세 질문", "섞기·보존·배분"], ["다음 글", "BERT·RoPE"]],
      "**계산 순서**를 따라 필요한 정보를 어떻게 섞고 보존하는지 본다",
      "여기서 본 계산 순서는 토큰 임베딩에 절대 위치를 더하는 예다. 층마다 어텐션과 앞먹임 신경망의 결과를 입력에 더한다. 마지막에 정규화한 뒤 어휘별 점수를 낸다. 새 모델은 무엇을 섞는가, 어느 경로로 정보를 보존하는가, 계산량을 어디에 배분하는가의 세 질문으로 비교한다. 다음 글로 위치 표현을 더 살피려면 RoPE 확장을, 양방향 읽기를 살피려면 BERT를 고른다.",
      ["계산 순서", "세 질문", "다음 글"],
    ),
  ],
};
