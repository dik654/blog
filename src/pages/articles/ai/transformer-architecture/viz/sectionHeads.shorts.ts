import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 8개(overview를 뺀 본문 절 전부, overview는 TransformerBlockViz가 h2 바로 아래에 있다).
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다. 장면 하나가 앞 장면에 상자 1~2개를 더한다.
 * 값은 모두 본문에 있는 것이다: 점수 1.0·2.0·3.0과 확률 0.269·0.731·0, d_model=4096·head 32개, FFN d_model=4·d_ff=8의 parameter 76개,
 * gradient 0.9배 32층의 3.4%, layer 32개의 약 70억 개, 어휘 128,000개, 입력 [BOS, 나는, 간다]와 정답 [나는, 간다, EOS],
 * dropout 0.1, warmup 4000 step, Chinchilla 70B와 1.4T token(parameter당 약 20 token).
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const INPUT_HEAD_SHORT: ShortExplainerSpec = { id: "tfa-head-input", ...head("입력 계약", "문자열이 모델의 첫 입력과 마스크가 되기까지 무엇을 거칠까?", [
  ["토큰 번호", "정수 ID"],
  ["입력 표", "번호마다 한 행"],
  ["위치 신호", "더하는 좌표"],
  ["읽기 마스크", "볼 수 있는 쌍"],
  ["채점 마스크", "학습할 target"],
], [
  [3, "첫 입력", "정수 번호의 행에 위치 신호를 더해 첫 입력을 만든다", "2절 · 번호에서 첫 block까지", "**입력 표**에 **위치 신호**를 더한 것이 첫 block의 입력이다", "모델이 받는 것은 문자열이나 one-hot이 아니라 tokenizer가 만든 정수 번호이다. embedding 층이 번호마다 입력 표의 한 행을 조회하고, 같은 d_model 차원의 위치 신호를 더하면 [batch, sequence, d_model] 입력이 된다."],
  [4, "읽기", "읽을 수 있는 쌍은 위치 신호와 별도의 tensor이다", "2절 · 어느 key를 읽을까", "**읽기 마스크**는 어느 key 위치를 읽을지 정한다", "읽기 마스크는 query마다 어느 key 위치를 읽을 수 있는지 정하며 batch와 head 축으로 broadcast되어 [B, H, N, N] 크기로 쓰인다. padding을 가리는 일도 이 마스크가 맡는다."],
  [5, "채점", "채점할 target은 읽기와 다른 질문이다", "2절 · 어느 target을 채점할까", "**채점 마스크**는 gradient를 낼 target을 정한다", "채점 마스크는 목적함수에 넣을 target을 고른다. padding을 attention에서 가렸다고 loss에서 자동으로 빠지지 않으므로 padding 쪽과 position ID, causal mask, label shift를 읽기 마스크와 따로 검사한다."],
]) };

export const POSITION_HEAD_SHORT: ShortExplainerSpec = { id: "tfa-head-position", ...head("위치 신호", "순서를 모르는 어텐션에 위치를 어디로 알려 줄까?", [
  ["같은 토큰들", "순서만 다름"],
  ["위치 신호", "순서 좌표"],
  ["입력에 더함", "절대 위치"],
  ["Q·K 회전", "RoPE"],
  ["점수에 편향", "ALiBi 계열"],
], [
  [3, "문제", "순서만 다른 두 문장은 위치 신호가 있어야 구분된다", "3절 · 순열에 따라가는 출력", "**위치 신호**를 **입력에 더함**으로 순서 좌표가 생긴다", "'개가 사람을 문다'와 '사람이 개를 문다'는 비슷한 token 집합이지만 역할이 반대이다. 위치 정보가 없는 self-attention은 입력을 순열하면 출력 순서만 따라 바뀌므로, 절대 위치 방식은 입력 embedding에 좌표를 더한다."],
  [4, "회전", "RoPE는 입력 대신 Q·K를 돌린다", "3절 · 개입 자리 하나", "**Q·K 회전**은 입력을 건드리지 않는다", "RoPE는 Q·K 회전으로 상대 위치를 담는다. 입력 embedding에 좌표를 더하는 방식과 달리 점수를 만드는 Q와 K에 위치가 들어간다."],
  [5, "편향", "ALiBi 계열은 점수에 거리 bias를 더한다", "3절 · 개입 자리 둘", "**점수에 편향**을 더하는 방식도 있다", "ALiBi 계열은 점수에 편향으로 거리 penalty를 더한다. 그래서 context window 128k라는 설정값만으로 128k 전체의 retrieval 품질을 결론 내리지 않고 학습 길이와 평가를 함께 본다."],
]) };

export const ATTENTION_HEAD_SHORT: ShortExplainerSpec = { id: "tfa-head-attention", ...head("읽기 계약", "어느 위치가 어느 위치를 읽을 수 있는지는 어떻게 정할까?", [
  ["질의 위치", "읽는 쪽 Q"],
  ["키·값 출처", "읽히는 쪽 K·V"],
  ["미래 가리기", "−∞를 더함"],
  ["확률표", "행마다 합 1"],
  ["n×n 비용", "쌍마다 계산"],
], [
  [3, "범위", "출처와 가림이 Q·K·V라는 이름보다 먼저이다", "4절 · 출처와 읽기 범위", "**질의 위치**가 읽을 **키·값 출처**와 범위를 먼저 정한다", "encoder self-attention은 같은 입력의 유효한 위치를 모두 읽고 decoder causal self-attention은 미래 가리기로 미래 key를 막는다. cross-attention에서는 질의 위치가 decoder에서 오지만 키·값 출처는 encoder output이다."],
  [4, "확률", "점수 1.0·2.0·3.0에서 세 번째가 확률 0이 된다", "4절 · softmax 전에 가린다", "**확률표**는 가린 key에 정확히 0을 준다", "두 번째 위치의 점수가 1.0, 2.0, 3.0이면 세 번째는 미래 key라 −∞를 더해 [1.0, 2.0, −∞]가 된다. 확률표의 그 행은 약 [0.269, 0.731, 0]이라 아직 오지 않은 token의 value가 출력에 섞이지 않는다."],
  [5, "비용", "모든 쌍을 비교하면 점수표가 n×n이 된다", "4절 · 긴 context의 병목", "**n×n 비용**은 점수와 확률표에서 생긴다", "query n개가 key n개를 모두 비교하면 점수와 확률표가 n×n이라 계산은 O(n²d), 점수 메모리는 O(n²)이다. FlashAttention은 materialization을 줄이지만 모든 쌍을 계산하는 n² 연산 자체를 선형으로 바꾸지는 않는다."],
]) };

export const BLOCK_HEAD_SHORT: ShortExplainerSpec = { id: "tfa-head-block", ...head("블록 한 번", "블록 하나는 무엇을 섞고 무엇을 쌓을까?", [
  ["토큰 섞기", "어텐션"],
  ["특징 섞기", "FFN 4→8→4"],
  ["잔차 더하기", "y=x+F(x)"],
  ["정규화", "Norm의 자리"],
  ["폭과 깊이", "d_model·층 수"],
], [
  [3, "섞기", "위치 사이를 섞고 위치 안을 섞어 입력에 더한다", "5절 · 두 축과 잔차", "**토큰 섞기**와 **특징 섞기**의 update를 **잔차 더하기**로 쌓는다", "attention은 token 축을 섞고 FFN은 각 위치의 feature 축을 넓혔다 되돌려 섞는다. 둘의 결과는 y=x+F(x)로 입력에 더해진다. 항등 항 덕분에 gradient를 0.9배로 줄이는 layer 32개를 지나도 이 경로의 몫은 줄지 않는다(F만 곱하면 3.4%)."],
  [4, "자리", "정규화를 sublayer 앞에 둘지 뒤에 둘지 정한다", "5절 · pre-norm과 post-norm", "**정규화**는 y=x+F(Norm(x))처럼 앞에 두기도 한다", "pre-norm은 sublayer 입력만 정규화하고 post-norm은 더한 결과를 정규화한다. Norm 자리에는 평균을 빼지 않고 제곱평균으로만 나누는 RMSNorm이 최근 대형 model 다수에 들어가며, pre-norm이 항상 낫다는 보장은 없다."],
  [5, "크기", "d_model=4096과 layer 32개가 약 70억 개를 만든다", "5절 · 모델 크기의 두 축", "**폭과 깊이**가 같은 parameter 예산을 나눠 쓴다", "d_model이 폭, layer 수가 깊이이다. d_model=4096, layer 32개면 layer마다 12d²를 쓰고 embedding까지 약 70억 개 규모가 된다. FFN은 d_model=4, d_ff=8이면 bias까지 76개이다."],
]) };

export const OUTPUT_HEAD_SHORT: ShortExplainerSpec = { id: "tfa-head-output", ...head("출력 머리", "마지막 hidden state는 어떻게 다음 token이 될까?", [
  ["마지막 상태", "위치별 벡터"],
  ["어휘 점수", "128,000개"],
  ["확률분포", "합이 1"],
  ["정답 채점", "학습의 loss"],
  ["선택 규칙", "추론의 정책"],
], [
  [3, "투영", "hidden state를 어휘 크기의 점수와 분포로 바꾼다", "6절 · LM head", "**어휘 점수**에 softmax를 적용해 **확률분포**를 만든다", "decoder language model의 LM head는 각 위치의 d_model 마지막 상태를 vocabulary 크기의 logits로 투영한다. 어휘가 128,000개이면 어휘 점수도 128,000개이고, softmax가 이를 합이 1인 확률분포로 바꾼다."],
  [4, "채점", "정답은 입력보다 한 칸 이동한 token이다", "6절 · label shift와 loss mask", "**정답 채점**은 한 칸 이동한 target만 채점한다", "입력이 [BOS, 나는, 간다]이면 target은 한 칸 이동한 [나는, 간다, EOS]이다. causal mask는 미래 입력을 읽지 못하게 하고 loss mask는 prompt·padding처럼 채점하지 않을 target을 제외하니 두 mask는 서로 다른 질문에 답한다."],
  [5, "선택", "추론에서는 정답이 없어 선택 규칙이 고른다", "6절 · 학습된 값이 아닌 정책", "**선택 규칙**은 model weight가 아니다", "추론에서는 정답이 주어지지 않는다. temperature·top-k·top-p는 학습된 weight가 아니라 logits를 token으로 바꾸는 decoding policy이므로 선택 규칙을 바꿔도 모델을 다시 학습하지 않는다."],
]) };

export const TRAINING_HEAD_SHORT: ShortExplainerSpec = { id: "tfa-head-training", ...head("학습 조건", "같은 구조에서 결과를 가르는 학습 조건은 무엇일까?", [
  ["구조 설정", "층 수·폭"],
  ["학습률", "올랐다 내려감"],
  ["드롭아웃", "비율 0.1"],
  ["수치 정밀도", "BF16·FP16"],
  ["병렬 분할", "DP·TP·PP"],
], [
  [3, "곡선", "구조 설정이 같아도 학습률과 드롭아웃이 결과를 바꾼다", "7절 · 구조 밖의 조건", "**학습률**은 오르다 내려가고 **드롭아웃**은 두 곳에 걸린다", "구조 설정이 같아도 initialization·optimizer·학습률 schedule이 다르면 최종 loss가 달라진다. 원 논문의 학습률은 4000 step 동안 오른 뒤 step의 제곱근에 반비례해 내려가고 드롭아웃 0.1은 residual 직전과 embedding 합 직후에 걸린다."],
  [4, "정밀도", "정밀도를 낮춰도 메모리가 정확히 절반이 되지 않는다", "7절 · 메모리의 구성", "**수치 정밀도**는 weight 말고도 메모리를 나눈다", "메모리는 weight 외에 gradient·optimizer moment·master weight·activation·buffer도 차지한다. BF16·FP16·FP8을 써도 전체가 정확히 절반이나 4분의 1이 되지 않고 loss scaling도 함께 본다."],
  [5, "병렬", "병렬 분할은 모델의 뜻이 아니라 tensor 소유권을 바꾼다", "7절 · 재현 기록", "**병렬 분할**의 범위까지 기록해야 재현된다", "DP는 sample을, TP는 layer tensor를, PP는 layer 구간을 나누고 MoE는 expert routing 통신을 더한다. 같은 global batch와 optimizer state를 재현하려면 병렬 분할과 gradient accumulation까지 기록한다."],
]) };

export const SCALING_HEAD_SHORT: ShortExplainerSpec = { id: "tfa-head-scaling", ...head("규모 법칙", "손실 곡선으로 모델 크기와 데이터 양을 어떻게 나눌까?", [
  ["작은 실험", "여러 크기 run"],
  ["손실 곡선", "N·D로 감소"],
  ["예산 배분", "70B·1.4T"],
  ["적용 범위", "밖은 재추정"],
  ["제품 비용", "추론까지"],
], [
  [3, "곡선", "작은 실험의 손실 곡선으로 큰 예산을 짐작한다", "8절 · 매끄러운 감소 경향과 배분", "**손실 곡선**을 보고 **예산 배분**을 정한다", "language-model validation loss는 일정 범위 안에서 parameter 수와 token 수에 대해 매끄러운 power-law 경향을 보였다. Chinchilla는 고정 compute에서 70B model을 1.4T token으로 학습해 비교했고 parameter당 약 20 token은 그 실험 범위의 근사이다."],
  [4, "범위", "곡선의 계수는 실험 family에 딸려 있다", "8절 · 읽을 수 있는 범위", "**적용 범위**가 바뀌면 계수를 다시 추정한다", "architecture·data mixture·optimizer·평가 domain이 바뀌면 coefficient를 다시 추정한다. fitted exponent는 보편 상수가 아니라 관측한 범위에 딸린 값이다."],
  [5, "제품", "추론 비용을 넣으면 최적점이 달라진다", "8절 · 학습 최적과 제품 최적", "**제품 비용**까지 세면 최적점이 training-optimal과 달라진다", "반복 serving 비용과 data scarcity를 넣으면 training-optimal 지점과 제품 비용 기준의 최적점이 달라진다. 평균 loss가 매끄럽게 줄어도 개별 capability가 언제 나타날지는 따라 나오지 않는다."],
]) };

export const NEXT_HEAD_SHORT: ShortExplainerSpec = { id: "tfa-head-next", ...head("조립", "앞 절의 조각을 이으면 forward는 어떻게 흐를까?", [
  ["입력 합치기", "임베딩+위치"],
  ["층 반복", "어텐션→FFN"],
  ["최종 정규화", "pre-norm 뒤"],
  ["어휘 점수", "128,000개"],
  ["다음 읽기", "BERT·RoPE"],
], [
  [3, "층 반복", "임베딩에 위치를 더하고 layer마다 두 update를 더한다", "9절 · decoder-only forward", "**입력 합치기** 뒤에 **층 반복**이 잔차로 쌓인다", "token ID의 embedding에 위치 신호를 더해 첫 residual stream을 만든다(입력 합치기). 층 반복은 layer마다 pre-norm attention의 update와 pre-norm FFN의 update를 차례로 더하고 num_layers만큼 되풀이한다."],
  [4, "점수", "마지막 정규화 뒤에 어휘 점수가 나온다", "9절 · 출력 쪽 끝", "**최종 정규화** 뒤에 **어휘 점수**가 나온다", "pre-norm 구조는 마지막 layer를 나온 뒤 최종 정규화를 한 번 더 두고(post-norm이면 생략) W_vocab을 곱해 logits를 낸다. 이 어휘 점수가 학습에서는 loss, 추론에서는 다음 token의 확률로 쓰인다."],
  [5, "다음", "읽을 곳은 질문에 따라 갈린다", "9절 · 다음 글", "**다음 읽기**는 BERT·attention 이론·RoPE 확장이다", "encoder-only를 보려면 BERT로, attention 계산의 수식은 Attention 이론으로, 긴 context의 위치 확장은 RoPE·YaRN 글로 간다. 새 모델은 무엇을 섞는가, 어떤 경로를 보존하는가, 계산량을 어디에 배분하는가로 비교한다."],
]) };
